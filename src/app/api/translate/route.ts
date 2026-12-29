import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { sanitizeLanguageCode, sanitizeUserTextInput } from "@/lib/security/validation";

const MAX_TEXT_LENGTH = 500;
const DEEPL_ALLOWED_HOSTS = new Set(["api-free.deepl.com", "api.deepl.com"]);

const DEEPL_SOURCE_MAP: Record<string, string> = {
  en: "EN",
  ja: "JA",
  ar: "AR",
  es: "ES",
  ko: "KO",
  fr: "FR",
  zh: "ZH",
  de: "DE",
};

const DEEPL_TARGET_MAP: Record<string, string> = {
  en: "EN-US",
  ja: "JA",
  ar: "AR",
  es: "ES",
  ko: "KO",
  fr: "FR",
  zh: "ZH",
  de: "DE",
};

const MYMEMORY_LANG_MAP: Record<string, string> = {
  en: "en",
  ja: "ja",
  ar: "ar",
  es: "es",
  ko: "ko",
  fr: "fr",
  zh: "zh-CN",
  de: "de",
};

function resolveDeepLEndpoint(apiKey: string): string {
  const configured = process.env.DEEPL_API_URL?.trim();
  if (configured) {
    try {
      const parsed = new URL(configured);
      if (parsed.protocol === "https:" && DEEPL_ALLOWED_HOSTS.has(parsed.hostname)) {
        return `${parsed.origin}/v2/translate`;
      }
    } catch {
      // Fall back to official endpoint inferred from key format.
    }
  }
  return apiKey.endsWith(":fx")
    ? "https://api-free.deepl.com/v2/translate"
    : "https://api.deepl.com/v2/translate";
}

function getClientKey(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("x-real-ip")?.trim() || "local";
}

function isSameOriginRequest(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const host = request.headers.get("host");
  if (!host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function GET() {
  const deeplConfigured = Boolean(process.env.DEEPL_API_KEY?.trim());
  return NextResponse.json(
    {
      configured: true,
      deeplConfigured,
      mymemoryAvailable: true,
      provider: deeplConfigured ? "deepl" : "mymemory",
      maxLength: MAX_TEXT_LENGTH,
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}

async function translateWithMyMemory(
  text: string,
  sourceCode: string,
  targetCode: string,
): Promise<NextResponse> {
  const src = MYMEMORY_LANG_MAP[sourceCode];
  const dst = MYMEMORY_LANG_MAP[targetCode];
  if (!src || !dst) {
    return NextResponse.json(
      { ok: false, code: "UNSUPPORTED_LANGUAGE", message: "Unsupported language pair." },
      { status: 400 },
    );
  }

  const endpoint = new URL("https://api.mymemory.translated.net/get");
  endpoint.searchParams.set("q", text);
  endpoint.searchParams.set("langpair", `${src}|${dst}`);

  const upstream = await fetch(endpoint.toString(), {
    method: "GET",
    signal: AbortSignal.timeout(10_000),
    cache: "no-store",
  });

  if (!upstream.ok) {
    const code = upstream.status === 429 ? "QUOTA_EXCEEDED" : "UPSTREAM_ERROR";
    return NextResponse.json(
      {
        ok: false,
        code,
        message:
          code === "QUOTA_EXCEEDED"
            ? "Free daily translation limit reached."
            : "Translation service is temporarily unavailable.",
      },
      { status: code === "QUOTA_EXCEEDED" ? 429 : 502 },
    );
  }

  const data = (await upstream.json()) as {
    responseStatus?: number;
    quotaFinished?: boolean;
    responseData?: { translatedText?: string };
    matches?: Array<{
      id?: string | number;
      translation?: string;
      "created-by"?: string;
    }>;
  };

  if (data.quotaFinished || data.responseStatus === 429) {
    return NextResponse.json(
      {
        ok: false,
        code: "QUOTA_EXCEEDED",
        message: "Free daily translation limit reached.",
      },
      { status: 429 },
    );
  }

  // Prefer MyMemory's machine translation ("MT!") over crowdsourced memory entries
  // to avoid polluted placeholder translations (e.g. WordPress test strings).
  const mtMatch = Array.isArray(data.matches)
    ? data.matches.find(
        (m) =>
          typeof m?.translation === "string" &&
          m.translation.trim().length > 0 &&
          (m["created-by"] === "MT!" || String(m.id ?? "") === "0"),
      )
    : undefined;

  const translatedText = mtMatch?.translation ?? data.responseData?.translatedText;
  if (typeof translatedText !== "string" || !translatedText.trim()) {
    return NextResponse.json(
      { ok: false, code: "UPSTREAM_ERROR", message: "Unexpected response from translator." },
      { status: 502 },
    );
  }

  return NextResponse.json(
    {
      ok: true,
      provider: "mymemory",
      translatedText: translatedText.trim(),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: NextRequest) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      { ok: false, code: "FORBIDDEN", message: "Cross-origin requests are not allowed." },
      { status: 403 },
    );
  }

  const rate = checkRateLimit(`translate:${getClientKey(request)}`, 20, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        code: "RATE_LIMITED",
        message: "Too many translation requests. Please wait a moment.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(Math.ceil(rate.resetAfterMs / 1000)) },
      },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, code: "INVALID_JSON", message: "Invalid request payload." },
      { status: 400 },
    );
  }

  if (typeof body !== "object" || body === null) {
    return NextResponse.json(
      { ok: false, code: "INVALID_PAYLOAD", message: "Invalid request payload." },
      { status: 400 },
    );
  }

  const payload = body as Record<string, unknown>;
  if (payload.consentToExternalSend !== true) {
    return NextResponse.json(
      {
        ok: false,
        code: "CONSENT_REQUIRED",
        message: "Explicit consent is required before sending text to an external API.",
      },
      { status: 400 },
    );
  }

  const text = sanitizeUserTextInput(payload.text, MAX_TEXT_LENGTH);
  if (!text) {
    return NextResponse.json(
      {
        ok: false,
        code: "INVALID_TEXT",
        message: `Please enter text between 1 and ${MAX_TEXT_LENGTH} characters.`,
      },
      { status: 400 },
    );
  }

  const sourceCode = sanitizeLanguageCode(payload.sourceLang, "ja");
  const targetCode = sanitizeLanguageCode(payload.targetLang, "en");
  if (sourceCode === targetCode) {
    return NextResponse.json(
      {
        ok: false,
        code: "SAME_LANGUAGE",
        message: "Source and target languages must be different.",
      },
      { status: 400 },
    );
  }

  const requestedProvider =
    payload.provider === "deepl" || payload.provider === "mymemory"
      ? payload.provider
      : process.env.DEEPL_API_KEY?.trim()
        ? "deepl"
        : "mymemory";

  try {
    if (requestedProvider === "mymemory") {
      return await translateWithMyMemory(text, sourceCode, targetCode);
    }

    const apiKey = process.env.DEEPL_API_KEY?.trim();
    if (!apiKey) {
      return NextResponse.json(
        {
          ok: false,
          code: "NOT_CONFIGURED",
          message: "DeepL API key is not configured on the server.",
        },
        { status: 503 },
      );
    }

    const sourceLang = DEEPL_SOURCE_MAP[sourceCode];
    const targetLang = DEEPL_TARGET_MAP[targetCode];
    if (!sourceLang || !targetLang) {
      return NextResponse.json(
        { ok: false, code: "UNSUPPORTED_LANGUAGE", message: "Unsupported language pair." },
        { status: 400 },
      );
    }

    const endpoint = resolveDeepLEndpoint(apiKey);
    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `DeepL-Auth-Key ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text: [text],
        source_lang: sourceLang,
        target_lang: targetLang,
      }),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });

    if (!upstream.ok) {
      // Never forward upstream raw error text or credentials to the browser.
      const code = upstream.status === 456 ? "QUOTA_EXCEEDED" : "UPSTREAM_ERROR";
      return NextResponse.json(
        {
          ok: false,
          code,
          message:
            upstream.status === 456
              ? "DeepL monthly free quota has been exceeded."
              : "Translation service is temporarily unavailable.",
        },
        { status: upstream.status === 456 ? 429 : 502 },
      );
    }

    const data = (await upstream.json()) as {
      translations?: Array<{ text?: string }>;
    };
    const translatedText = data.translations?.[0]?.text;
    if (typeof translatedText !== "string") {
      return NextResponse.json(
        { ok: false, code: "UPSTREAM_ERROR", message: "Unexpected response from translator." },
        { status: 502 },
      );
    }

    return NextResponse.json(
      {
        ok: true,
        provider: "deepl",
        translatedText,
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "UPSTREAM_TIMEOUT",
        message: "Could not reach translation service. Please try again later.",
      },
      { status: 504 },
    );
  }
}
