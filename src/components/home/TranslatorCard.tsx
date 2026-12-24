"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { LANGUAGES, getLanguageByCode } from "@/config/languages";
import { useAppPreferences } from "@/components/providers/AppPreferencesProvider";
import { Badge } from "@/components/ui/Badge";
import { AlertIcon, StopIcon, VolumeIcon } from "@/components/ui/Icons";
import { speakText, stopSpeaking } from "@/lib/speech/web-speech";
import {
  type AvailabilityState,
  checkBrowserTranslationAvailability,
  isBrowserTranslatorSupported,
  translateWithBrowser,
} from "@/lib/translate/browser-translator";

const MAX_LENGTH = 500;
const subscribeNoop = () => () => {};
type TranslatorEngine = "browser" | "deepl";

const COPY = {
  ja: {
    badgeReady: "DeepL サーバー連携 有効",
    badgeBrowserReady: "ブラウザ内蔵翻訳 利用可（完全無料・外部送信なし）",
    badgeBrowserDownload: "ブラウザ内蔵翻訳（初回モデル取得が必要）",
    badgeUnconfigured: "翻訳エンジン未接続（無料設定ガイドあり）",
    badgeChecking: "接続確認中…",
    engineBrowser: "ブラウザ内蔵（無料・ローカル）",
    engineDeepl: "DeepL（サーバー経由・高精度）",
    downloadingModel: "翻訳モデルを端末に取得中…",
    cancelBtn: "キャンセル",
    browserTimeoutError:
      "ブラウザ内蔵翻訳が応答しませんでした（タイムアウト）。アプリ内蔵ブラウザや初回モデル未取得の環境では動作しないことがあります。通常の Google Chrome で開くか、.env.local に無料の DEEPL_API_KEY を設定してご利用ください。",
    browserLocalNote: "入力文は外部サーバーへ送信されず、お使いのブラウザ内で翻訳されます。",
    browserUnavailablePair:
      "この言語ペアは現在のブラウザ内蔵翻訳で利用できません。DeepL連携または対応版 Chrome をお試しください。",
    title: "テキスト翻訳＋音声読み上げ",
    subtitle:
      "ブラウザ内蔵翻訳（APIキー不要・ローカル処理）とサーバー側 DeepL API Free の両方に対応した構成です。",
    sourceLabel: "入力言語",
    targetLabel: "翻訳先言語",
    swapLabel: "言語を入れ替え",
    placeholder: "翻訳したい文章を入力してください（最大500文字）",
    consentLabel: "入力した文章をサーバー経由で DeepL API へ送信することに同意する",
    translateBtn: "翻訳する",
    translating: "翻訳中…",
    resultLabel: "翻訳結果",
    speakBtn: "訳文を読み上げ",
    stopBtn: "停止",
    unconfiguredTitle: "利用可能な翻訳エンジンが見つかりません",
    unconfiguredBody:
      "① 対応版 Chrome（内蔵 Translator API 有効環境）なら APIキー不要・外部送信なしで使えます。② Safari 等や高精度翻訳を使う場合は、.env.local に無料の DEEPL_API_KEY（月50万文字まで無料）を設定して再起動してください。",
    sameLangError: "入力言語と翻訳先言語は別の言語を選んでください。",
    consentError: "外部APIへ送信する前に同意チェックを入れてください。",
    emptyError: "翻訳する文章を入力してください。",
    genericError: "翻訳に失敗しました。時間をおいて再度お試しください。",
    quotaError: "DeepL の月間無料枠の上限に達しました。",
    speechError: "音声を再生できませんでした。",
  },
  en: {
    badgeReady: "DeepL server adapter active",
    badgeBrowserReady: "Browser-local translator available (Free · No upload)",
    badgeBrowserDownload: "Browser-local translator (model download required)",
    badgeUnconfigured: "No translation engine available yet",
    badgeChecking: "Checking status…",
    engineBrowser: "Browser-local (Free · Offline)",
    engineDeepl: "DeepL (Server · High accuracy)",
    downloadingModel: "Downloading local translation model…",
    cancelBtn: "Cancel",
    browserTimeoutError:
      "Browser translation timed out. Embedded browsers or environments without the language pack may stall. Try opening in standard Google Chrome or setting a free DEEPL_API_KEY in .env.local.",
    browserLocalNote: "Text stays in your browser and is never uploaded to external servers.",
    browserUnavailablePair:
      "This language pair is unavailable in your browser translator. Try DeepL or a supported Chrome version.",
    title: "Text Translation + Speech",
    subtitle:
      "Supports both key-free browser-local translation and server-side DeepL API Free.",
    sourceLabel: "Source language",
    targetLabel: "Target language",
    swapLabel: "Swap languages",
    placeholder: "Type text to translate (up to 500 characters)",
    consentLabel: "I agree to send this text via the server to the DeepL API",
    translateBtn: "Translate",
    translating: "Translating…",
    resultLabel: "Translation",
    speakBtn: "Speak result",
    stopBtn: "Stop",
    unconfiguredTitle: "No translation engine is active yet",
    unconfiguredBody:
      "Use a Chrome version with the Built-in Translator API for free local translation, or add a free DEEPL_API_KEY (500k chars/month) to .env.local and restart.",
    sameLangError: "Please choose different source and target languages.",
    consentError: "Please confirm consent before sending text externally.",
    emptyError: "Please enter text to translate.",
    genericError: "Translation failed. Please try again later.",
    quotaError: "DeepL monthly free quota exceeded.",
    speechError: "Could not play audio for the translated text.",
  },
  ar: {
    badgeReady: "ربط DeepL عبر الخادم مفعّل",
    badgeBrowserReady: "الترجمة المدمجة بالمتصفح متاحة (مجانية · بلا رفع)",
    badgeBrowserDownload: "مترجم المتصفح (يتطلب تنزيل النموذج أولاً)",
    badgeUnconfigured: "لا يوجد محرك ترجمة متاح حالياً",
    badgeChecking: "جارٍ التحقق…",
    engineBrowser: "مدمجة بالمتصفح (مجانية · محلية)",
    engineDeepl: "DeepL (عبر الخادم · دقة عالية)",
    downloadingModel: "جارٍ تنزيل نموذج الترجمة المحلي…",
    cancelBtn: "إلغاء",
    browserTimeoutError:
      "انتهت مهلة مترجم المتصفح دون استجابة. قد لا يعمل في المتصفحات المدمجة أو عند غياب حزمة اللغة. افتح الصفحة في Google Chrome أو أضف DEEPL_API_KEY المجاني إلى .env.local.",
    browserLocalNote: "يبقى النص داخل متصفحك ولا يُرسل إلى أي خادم خارجي.",
    browserUnavailablePair:
      "زوج اللغات هذا غير متاح في مترجم المتصفح حالياً. جرّب DeepL أو إصدار Chrome مدعوم.",
    title: "ترجمة النص مع النطق الصوتي",
    subtitle:
      "يدعم الترجمة المحلية المجانية بالمتصفح وخدمة DeepL API Free عبر الخادم.",
    sourceLabel: "لغة المصدر",
    targetLabel: "لغة الهدف",
    swapLabel: "تبديل اللغتين",
    placeholder: "اكتب النص المراد ترجمته (حتى 500 حرف)",
    consentLabel: "أوافق على إرسال هذا النص عبر الخادم إلى خدمة DeepL API",
    translateBtn: "ترجمة",
    translating: "جارٍ الترجمة…",
    resultLabel: "نتيجة الترجمة",
    speakBtn: "نطق الترجمة",
    stopBtn: "إيقاف",
    unconfiguredTitle: "لا يوجد محرك ترجمة مفعّل بعد",
    unconfiguredBody:
      "استخدم إصدار Chrome الذي يدعم Translator API للترجمة المحلية المجانية، أو أضف DEEPL_API_KEY المجاني إلى .env.local وأعد تشغيل الخادم.",
    sameLangError: "يرجى اختيار لغتين مختلفتين.",
    consentError: "يرجى تأكيد الموافقة قبل الإرسال الخارجي.",
    emptyError: "يرجى إدخال نص للترجمة.",
    genericError: "تعذّرت الترجمة. حاول مرة أخرى لاحقاً.",
    quotaError: "تم تجاوز الحصة الشهرية المجانية لـ DeepL.",
    speechError: "تعذّر تشغيل صوت الترجمة.",
  },
} as const;

export function TranslatorCard() {
  const { uiLocale, nativeLanguage, targetLanguage } = useAppPreferences();
  const t = COPY[uiLocale];

  const browserSupported = useSyncExternalStore(
    subscribeNoop,
    isBrowserTranslatorSupported,
    () => false,
  );

  const [serverStatus, setServerStatus] = useState<"checking" | "ready" | "unconfigured">(
    "checking",
  );
  const [browserAvailability, setBrowserAvailability] = useState<AvailabilityState | "checking">(
    "checking",
  );
  const [preferredEngine, setPreferredEngine] = useState<TranslatorEngine | null>(null);
  const [downloadPercent, setDownloadPercent] = useState<number | null>(null);
  const [sourceLang, setSourceLang] = useState(nativeLanguage);
  const [destLang, setDestLang] = useState(targetLanguage);
  const [text, setText] = useState("");
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<{
    text: string;
    lang: string;
    engine: TranslatorEngine;
  } | null>(null);
  const [speaking, setSpeaking] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  const browserPairUsable =
    browserSupported &&
    browserAvailability !== "unavailable" &&
    browserAvailability !== "checking";

  const activeEngine: TranslatorEngine | null = (() => {
    if (preferredEngine === "deepl" && serverStatus === "ready") return "deepl";
    if (preferredEngine === "browser" && browserPairUsable) return "browser";
    if (browserPairUsable) return "browser";
    if (serverStatus === "ready") return "deepl";
    return null;
  })();

  useEffect(() => {
    let active = true;
    fetch("/api/translate", { cache: "no-store" })
      .then((res) => res.json())
      .then((data: { configured?: boolean }) => {
        if (!active) return;
        setServerStatus(data.configured ? "ready" : "unconfigured");
      })
      .catch(() => {
        if (!active) return;
        setServerStatus("unconfigured");
      });
    return () => {
      active = false;
      abortRef.current?.abort();
      stopSpeaking();
    };
  }, []);

  useEffect(() => {
    if (!browserSupported || sourceLang === destLang) return;
    let active = true;
    checkBrowserTranslationAvailability(sourceLang, destLang).then((state) => {
      if (!active) return;
      setBrowserAvailability(state);
    });
    return () => {
      active = false;
    };
  }, [browserSupported, sourceLang, destLang]);

  const handleSwap = () => {
    setSourceLang(destLang);
    setDestLang(sourceLang);
    setErrorMsg(null);
  };

  const handleCancel = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setLoading(false);
    setDownloadPercent(null);
  };

  const handleTranslate = async () => {
    setErrorMsg(null);
    setDownloadPercent(null);

    const trimmed = text.trim();
    if (!trimmed) {
      setErrorMsg(t.emptyError);
      return;
    }
    if (sourceLang === destLang) {
      setErrorMsg(t.sameLangError);
      return;
    }
    if (!activeEngine) {
      setErrorMsg(t.unconfiguredTitle);
      return;
    }
    if (activeEngine === "deepl" && !consent) {
      setErrorMsg(t.consentError);
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    stopSpeaking();
    setSpeaking(false);

    try {
      if (activeEngine === "browser") {
        const translatedText = await translateWithBrowser(
          trimmed,
          sourceLang,
          destLang,
          {
            signal: controller.signal,
            timeoutMs: 12_000,
            onProgress: (percent) => setDownloadPercent(percent),
          },
        );
        if (controller.signal.aborted) return;
        setResult({ text: translatedText, lang: destLang, engine: "browser" });
        return;
      }

      const response = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          text: trimmed,
          sourceLang,
          targetLang: destLang,
          consentToExternalSend: true,
        }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        code?: string;
        translatedText?: string;
      };

      if (!response.ok || !data.ok || typeof data.translatedText !== "string") {
        setErrorMsg(data.code === "QUOTA_EXCEEDED" ? t.quotaError : t.genericError);
        return;
      }

      setResult({ text: data.translatedText, lang: destLang, engine: "deepl" });
    } catch (error) {
      if (error instanceof Error) {
        if (error.message === "BROWSER_TRANSLATOR_ABORTED" || error.name === "AbortError") {
          return;
        }
        if (error.message === "BROWSER_TRANSLATOR_TIMEOUT") {
          setErrorMsg(t.browserTimeoutError);
          return;
        }
      }
      setErrorMsg(t.genericError);
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
      }
      setLoading(false);
      setDownloadPercent(null);
    }
  };

  const handleSpeakResult = () => {
    if (!result) return;
    const langInfo = getLanguageByCode(result.lang);
    setSpeaking(true);
    speakText({
      text: result.text,
      lang: langInfo.speechTag,
      rate: 1.0,
      onStart: () => setSpeaking(true),
      onEnd: () => setSpeaking(false),
      onError: () => {
        setSpeaking(false);
        setErrorMsg(t.speechError);
      },
    });
  };

  const sourceInfo = getLanguageByCode(sourceLang);
  const resultInfo = result ? getLanguageByCode(result.lang) : null;

  return (
    <section
      id="translator"
      className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8"
    >
      <div className="card-base rounded-2xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              variant={
                activeEngine === "deepl" || (activeEngine === "browser" && browserAvailability === "available")
                  ? "success"
                  : activeEngine === "browser"
                    ? "accent"
                    : serverStatus === "checking" || (browserSupported && browserAvailability === "checking")
                      ? "neutral"
                      : "warning"
              }
            >
              {activeEngine === "browser"
                ? browserAvailability === "downloadable" || browserAvailability === "downloading"
                  ? t.badgeBrowserDownload
                  : t.badgeBrowserReady
                : activeEngine === "deepl"
                  ? t.badgeReady
                  : serverStatus === "checking" || (browserSupported && browserAvailability === "checking")
                    ? t.badgeChecking
                    : t.badgeUnconfigured}
            </Badge>
          </div>

          {browserPairUsable && serverStatus === "ready" ? (
            <div className="flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-0.5">
              <button
                type="button"
                onClick={() => setPreferredEngine("browser")}
                aria-pressed={activeEngine === "browser"}
                className={`cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                  activeEngine === "browser"
                    ? "bg-[var(--brand-primary)] text-white"
                    : "text-[var(--text-secondary)]"
                }`}
              >
                {t.engineBrowser}
              </button>
              <button
                type="button"
                onClick={() => setPreferredEngine("deepl")}
                aria-pressed={activeEngine === "deepl"}
                className={`cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                  activeEngine === "deepl"
                    ? "bg-[var(--brand-primary)] text-white"
                    : "text-[var(--text-secondary)]"
                }`}
              >
                {t.engineDeepl}
              </button>
            </div>
          ) : null}
        </div>

        <h2 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
          {t.title}
        </h2>
        <p className="mt-1.5 text-sm text-[var(--text-secondary)]">{t.subtitle}</p>

        {!activeEngine && serverStatus !== "checking" ? (
          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[var(--status-warning-fg)]/30 bg-[var(--status-warning-bg)] p-3.5 text-xs leading-relaxed text-[var(--status-warning-fg)]">
            <AlertIcon className="mt-0.5 h-4 w-4 shrink-0" />
            <div>
              <p className="font-semibold">{t.unconfiguredTitle}</p>
              <p className="mt-0.5 text-[var(--text-secondary)]">{t.unconfiguredBody}</p>
            </div>
          </div>
        ) : null}

        <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
          <div>
            <label
              htmlFor="translate-source-lang"
              className="block text-xs font-medium text-[var(--text-secondary)]"
            >
              {t.sourceLabel}
            </label>
            <select
              id="translate-source-lang"
              value={sourceLang}
              onChange={(event) => setSourceLang(event.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-3 py-2.5 text-sm text-[var(--text-primary)]"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.nativeName} — {lang.name[uiLocale]}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={handleSwap}
            aria-label={t.swapLabel}
            title={t.swapLabel}
            className="h-10 cursor-pointer rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-3 text-sm font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            ⇄
          </button>

          <div>
            <label
              htmlFor="translate-target-lang"
              className="block text-xs font-medium text-[var(--text-secondary)]"
            >
              {t.targetLabel}
            </label>
            <select
              id="translate-target-lang"
              value={destLang}
              onChange={(event) => setDestLang(event.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-3 py-2.5 text-sm text-[var(--text-primary)]"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.nativeName} — {lang.name[uiLocale]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4">
          <textarea
            value={text}
            onChange={(event) => setText(event.target.value.slice(0, MAX_LENGTH))}
            dir={sourceInfo.direction}
            lang={sourceInfo.code}
            rows={3}
            placeholder={t.placeholder}
            className="w-full resize-y rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:border-[var(--border-strong)]"
          />
          <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
            {activeEngine === "deepl" ? (
              <label className="flex cursor-pointer items-center gap-2 text-xs text-[var(--text-secondary)]">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(event) => setConsent(event.target.checked)}
                  className="h-4 w-4 accent-[var(--brand-primary)]"
                />
                <span>{t.consentLabel}</span>
              </label>
            ) : (
              <span className="text-xs text-[var(--text-tertiary)]">
                {activeEngine === "browser" ? t.browserLocalNote : ""}
              </span>
            )}
            <span className="font-mono text-[11px] text-[var(--text-tertiary)]">
              {text.length} / {MAX_LENGTH}
            </span>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleTranslate}
            disabled={loading || !activeEngine}
            className="brand-gradient-bg cursor-pointer rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? t.translating : t.translateBtn}
          </button>
          {loading ? (
            <button
              type="button"
              onClick={handleCancel}
              className="cursor-pointer rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-4 py-2.5 text-xs font-semibold text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              {t.cancelBtn}
            </button>
          ) : null}
          {downloadPercent !== null && downloadPercent < 100 ? (
            <span className="text-xs text-[var(--brand-accent)]">
              {t.downloadingModel} {downloadPercent}%
            </span>
          ) : null}
        </div>

        {errorMsg ? (
          <div
            role="alert"
            className="mt-4 flex items-start gap-2 rounded-xl border border-[var(--status-danger-fg)]/30 bg-[var(--status-danger-bg)] p-3 text-xs text-[var(--status-danger-fg)]"
          >
            <AlertIcon className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        ) : null}

        {result && resultInfo ? (
          <div className="mt-5 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-canvas-alt)] p-4 sm:p-5">
            <p className="text-xs font-medium text-[var(--text-tertiary)]">
              {t.resultLabel} · {resultInfo.name[uiLocale]}
            </p>
            <p
              dir={resultInfo.direction}
              lang={resultInfo.code}
              className="mt-2 text-lg font-semibold leading-relaxed text-[var(--text-primary)]"
            >
              {result.text}
            </p>
            <div className="mt-4">
              {speaking ? (
                <button
                  type="button"
                  onClick={() => {
                    stopSpeaking();
                    setSpeaking(false);
                  }}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--status-danger-fg)]/40 bg-[var(--status-danger-bg)] px-4 py-2 text-xs font-semibold text-[var(--status-danger-fg)]"
                >
                  <StopIcon className="h-3.5 w-3.5" />
                  {t.stopBtn}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSpeakResult}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                >
                  <VolumeIcon className="h-3.5 w-3.5 text-[var(--brand-accent)]" />
                  {t.speakBtn}
                </button>
              )}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
