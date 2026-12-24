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
  const configured = Boolean(process.env.DEEPL_API_KEY?.trim());
  return NextResponse.json(
    {
      configured,
      provider: configured ? "deepl" : "none",
      maxLength: MAX_TEXT_LENGTH,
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

  const apiKey = process.env.DEEPL_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      {
        ok: false,
        code: "NOT_CONFIGURED",
        message: "Server-side translation API key is not configured.",
      },
      { status: 503 },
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

  const sourceLang = DEEPL_SOURCE_MAP[sourceCode];
  const targetLang = DEEPL_TARGET_MAP[targetCode];
  if (!sourceLang || !targetLang) {
    return NextResponse.json(
      { ok: false, code: "UNSUPPORTED_LANGUAGE", message: "Unsupported language pair." },
      { status: 400 },
    );
  }

  try {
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
