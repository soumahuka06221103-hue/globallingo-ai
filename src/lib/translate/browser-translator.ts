"use client";

export type AvailabilityState =
  | "available"
  | "downloadable"
  | "downloading"
  | "unavailable";

interface TranslatorInstance {
  translate(text: string): Promise<string>;
  destroy?: () => void;
}

interface ModernTranslatorAPI {
  availability(options: {
    sourceLanguage: string;
    targetLanguage: string;
  }): Promise<string>;
  create(options: {
    sourceLanguage: string;
    targetLanguage: string;
    signal?: AbortSignal;
    monitor?: (monitor: EventTarget) => void;
  }): Promise<TranslatorInstance>;
}

interface LegacyTranslationAPI {
  canTranslate?(options: {
    sourceLanguage: string;
    targetLanguage: string;
  }): Promise<string>;
  createTranslator?(options: {
    sourceLanguage: string;
    targetLanguage: string;
  }): Promise<TranslatorInstance>;
}

function getModernApi(): ModernTranslatorAPI | null {
  if (typeof window === "undefined") return null;
  const candidate = (window as unknown as { Translator?: ModernTranslatorAPI }).Translator;
  if (
    candidate &&
    typeof candidate.availability === "function" &&
    typeof candidate.create === "function"
  ) {
    return candidate;
  }
  return null;
}

function getLegacyApi(): LegacyTranslationAPI | null {
  if (typeof window === "undefined") return null;
  const candidate = (window as unknown as { translation?: LegacyTranslationAPI }).translation;
  if (candidate && typeof candidate.createTranslator === "function") {
    return candidate;
  }
  return null;
}

function withTimeout<T>(
  promise: Promise<T>,
  timeoutMs: number,
  errorCode: string,
  externalSignal?: AbortSignal,
): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    let settled = false;

    const timer = window.setTimeout(() => {
      if (settled) return;
      settled = true;
      reject(new Error(errorCode));
    }, timeoutMs);

    const onAbort = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      reject(new Error("BROWSER_TRANSLATOR_ABORTED"));
    };

    if (externalSignal) {
      if (externalSignal.aborted) {
        onAbort();
        return;
      }
      externalSignal.addEventListener("abort", onAbort, { once: true });
    }

    promise.then(
      (value) => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timer);
        externalSignal?.removeEventListener("abort", onAbort);
        resolve(value);
      },
      (err) => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timer);
        externalSignal?.removeEventListener("abort", onAbort);
        reject(err);
      },
    );
  });
}

export function isBrowserTranslatorSupported(): boolean {
  return Boolean(getModernApi() || getLegacyApi());
}

function normalizeAvailability(raw: string): AvailabilityState {
  if (raw === "available" || raw === "readily") return "available";
  if (raw === "downloadable" || raw === "after-download") return "downloadable";
  if (raw === "downloading") return "downloading";
  return "unavailable";
}

export async function checkBrowserTranslationAvailability(
  sourceLanguage: string,
  targetLanguage: string,
): Promise<AvailabilityState> {
  const modern = getModernApi();
  if (modern) {
    try {
      const status = await withTimeout(
        modern.availability({ sourceLanguage, targetLanguage }),
        4_000,
        "BROWSER_AVAILABILITY_TIMEOUT",
      );
      return normalizeAvailability(status);
    } catch {
      return "unavailable";
    }
  }

  const legacy = getLegacyApi();
  if (legacy?.canTranslate) {
    try {
      const status = await withTimeout(
        legacy.canTranslate({ sourceLanguage, targetLanguage }),
        4_000,
        "BROWSER_AVAILABILITY_TIMEOUT",
      );
      return normalizeAvailability(status);
    } catch {
      return "unavailable";
    }
  }

  return legacy ? "available" : "unavailable";
}

export async function translateWithBrowser(
  text: string,
  sourceLanguage: string,
  targetLanguage: string,
  options?: {
    signal?: AbortSignal;
    timeoutMs?: number;
    onProgress?: (percent: number) => void;
  },
): Promise<string> {
  const timeoutMs = options?.timeoutMs ?? 12_000;
  const externalSignal = options?.signal;
  const modern = getModernApi();

  if (modern) {
    const controller = new AbortController();
    const forwardAbort = () => controller.abort();
    externalSignal?.addEventListener("abort", forwardAbort, { once: true });

    try {
      const translator = await withTimeout(
        modern.create({
          sourceLanguage,
          targetLanguage,
          signal: controller.signal,
          monitor(monitor) {
            if (!options?.onProgress) return;
            monitor.addEventListener("downloadprogress", (event) => {
              const loaded = (event as Event & { loaded?: number }).loaded;
              if (typeof loaded === "number") {
                options.onProgress?.(Math.round(loaded * 100));
              }
            });
          },
        }),
        timeoutMs,
        "BROWSER_TRANSLATOR_TIMEOUT",
        externalSignal,
      );

      try {
        return await withTimeout(
          translator.translate(text),
          timeoutMs,
          "BROWSER_TRANSLATOR_TIMEOUT",
          externalSignal,
        );
      } finally {
        translator.destroy?.();
      }
    } catch (error) {
      controller.abort();
      throw error;
    } finally {
      externalSignal?.removeEventListener("abort", forwardAbort);
    }
  }

  const legacy = getLegacyApi();
  if (legacy?.createTranslator) {
    const translator = await withTimeout(
      legacy.createTranslator({ sourceLanguage, targetLanguage }),
      timeoutMs,
      "BROWSER_TRANSLATOR_TIMEOUT",
      externalSignal,
    );
    try {
      return await withTimeout(
        translator.translate(text),
        timeoutMs,
        "BROWSER_TRANSLATOR_TIMEOUT",
        externalSignal,
      );
    } finally {
      translator.destroy?.();
    }
  }

  throw new Error("BROWSER_TRANSLATOR_UNSUPPORTED");
}
