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
const SPEED_OPTIONS = [0.75, 1.0, 1.25] as const;
const subscribeNoop = () => () => {};
type TranslatorEngine = "mymemory" | "deepl" | "browser";

const COPY = {
  ja: {
    badgeDeepl: "DeepL サーバー連携 有効",
    badgeMymemory: "無料翻訳API 利用可（APIキー不要）",
    badgeBrowserReady: "ブラウザ内蔵翻訳 利用可（完全無料・外部送信なし）",
    badgeChecking: "接続確認中…",
    engineMymemory: "無料翻訳（キー不要）",
    engineDeepl: "DeepL（高精度）",
    engineBrowser: "ブラウザ内蔵（ローカル）",
    downloadingModel: "翻訳モデルを端末に取得中…",
    cancelBtn: "キャンセル",
    browserTimeoutError:
      "ブラウザ内蔵翻訳が応答しませんでした。「無料翻訳（キー不要）」に切り替えてお試しください。",
    browserLocalNote: "入力文は外部サーバーへ送信されず、お使いのブラウザ内で翻訳されます。",
    title: "テキスト翻訳＋音声読み上げ",
    subtitle:
      "APIキー不要ですぐ使える無料翻訳（MyMemory）・ブラウザ内蔵翻訳・DeepL API Free に対応し、原文と訳文を速度変更つきで読み上げできます。",
    sourceLabel: "入力言語",
    targetLabel: "翻訳先言語",
    swapLabel: "言語を入れ替え",
    placeholder: "翻訳したい文章を入力してください（最大500文字）",
    consentMymemory:
      "入力した文章をサーバー経由で無料の公開翻訳API（MyMemory）へ送信することに同意する（個人情報・機密情報は入力不可）",
    consentDeepl:
      "入力した文章をサーバー経由で DeepL API へ送信することに同意する",
    speedLabel: "再生速度",
    speakSourceBtn: "原文を読み上げ",
    translateBtn: "翻訳する",
    translating: "翻訳中…",
    resultLabel: "翻訳結果",
    speakBtn: "訳文を読み上げ",
    stopBtn: "停止",
    copyBtn: "コピー",
    copiedBtn: "コピー済み",
    sameLangError: "入力言語と翻訳先言語は別の言語を選んでください。",
    consentError: "外部APIへ送信する前に同意チェックを入れてください。",
    emptyError: "翻訳する文章を入力してください。",
    genericError: "翻訳に失敗しました。時間をおいて再度お試しください。",
    quotaErrorMymemory:
      "無料翻訳の本日の利用上限に達しました。時間をおくか .env.local に無料の DEEPL_API_KEY を設定してください。",
    quotaErrorDeepl: "DeepL の月間無料枠の上限に達しました。",
    speechError: "音声を再生できませんでした。",
    providerLabel: {
      mymemory: "MyMemory（無料公開API）",
      deepl: "DeepL API",
      browser: "ブラウザ内蔵（ローカル）",
    },
  },
  en: {
    badgeDeepl: "DeepL server adapter active",
    badgeMymemory: "Free translation API ready (No API key needed)",
    badgeBrowserReady: "Browser-local translator available (Free · No upload)",
    badgeChecking: "Checking status…",
    engineMymemory: "Free API (No key)",
    engineDeepl: "DeepL (High accuracy)",
    engineBrowser: "Browser-local",
    downloadingModel: "Downloading local translation model…",
    cancelBtn: "Cancel",
    browserTimeoutError:
      "Browser translation timed out. Please switch to 'Free API (No key)' to translate right away.",
    browserLocalNote: "Text stays in your browser and is never uploaded to external servers.",
    title: "Text Translation + Speech",
    subtitle:
      "Works right away with free MyMemory translation (no key required), optional browser-local translation, or DeepL API Free—with adjustable speech speed for source and result.",
    sourceLabel: "Source language",
    targetLabel: "Target language",
    swapLabel: "Swap languages",
    placeholder: "Type text to translate (up to 500 characters)",
    consentMymemory:
      "I agree to send this text via the server to the public MyMemory API (do not enter private or sensitive data)",
    consentDeepl: "I agree to send this text via the server to the DeepL API",
    speedLabel: "Speed",
    speakSourceBtn: "Speak source",
    translateBtn: "Translate",
    translating: "Translating…",
    resultLabel: "Translation",
    speakBtn: "Speak result",
    stopBtn: "Stop",
    copyBtn: "Copy",
    copiedBtn: "Copied",
    sameLangError: "Please choose different source and target languages.",
    consentError: "Please confirm consent before sending text externally.",
    emptyError: "Please enter text to translate.",
    genericError: "Translation failed. Please try again later.",
    quotaErrorMymemory:
      "Free daily translation quota reached. Try later or add a free DEEPL_API_KEY in .env.local.",
    quotaErrorDeepl: "DeepL monthly free quota exceeded.",
    speechError: "Could not play audio.",
    providerLabel: {
      mymemory: "MyMemory (Free public API)",
      deepl: "DeepL API",
      browser: "Browser-local",
    },
  },
  ar: {
    badgeDeepl: "ربط DeepL عبر الخادم مفعّل",
    badgeMymemory: "واجهة الترجمة المجانية جاهزة (بلا مفتاح API)",
    badgeBrowserReady: "الترجمة المدمجة بالمتصفح متاحة (مجانية · بلا رفع)",
    badgeChecking: "جارٍ التحقق…",
    engineMymemory: "مجانية (بلا مفتاح)",
    engineDeepl: "DeepL (دقة عالية)",
    engineBrowser: "مدمجة بالمتصفح",
    downloadingModel: "جارٍ تنزيل نموذج الترجمة المحلي…",
    cancelBtn: "إلغاء",
    browserTimeoutError:
      "انتهت مهلة مترجم المتصفح. بدّل إلى «مجانية (بلا مفتاح)» للترجمة الفورية.",
    browserLocalNote: "يبقى النص داخل متصفحك ولا يُرسل إلى أي خادم خارجي.",
    title: "ترجمة النص مع النطق الصوتي",
    subtitle:
      "يعمل فوراً عبر MyMemory المجانية (بلا مفتاح)، أو مترجم المتصفح، أو DeepL API Free، مع نطق النص الأصلي والترجمة والتحكم بالسرعة.",
    sourceLabel: "لغة المصدر",
    targetLabel: "لغة الهدف",
    swapLabel: "تبديل اللغتين",
    placeholder: "اكتب النص المراد ترجمته (حتى 500 حرف)",
    consentMymemory:
      "أوافق على إرسال هذا النص عبر الخادم إلى خدمة MyMemory العامة (تجنّب إدخال بيانات سرية أو شخصية)",
    consentDeepl: "أوافق على إرسال هذا النص عبر الخادم إلى خدمة DeepL API",
    speedLabel: "السرعة",
    speakSourceBtn: "نطق الأصل",
    translateBtn: "ترجمة",
    translating: "جارٍ الترجمة…",
    resultLabel: "نتيجة الترجمة",
    speakBtn: "نطق الترجمة",
    stopBtn: "إيقاف",
    copyBtn: "نسخ",
    copiedBtn: "تم النسخ",
    sameLangError: "يرجى اختيار لغتين مختلفتين.",
    consentError: "يرجى تأكيد الموافقة قبل الإرسال الخارجي.",
    emptyError: "يرجى إدخال نص للترجمة.",
    genericError: "تعذّرت الترجمة. حاول مرة أخرى لاحقاً.",
    quotaErrorMymemory:
      "تم بلوغ الحد اليومي المجاني للترجمة. حاول لاحقاً أو أضف DEEPL_API_KEY في .env.local.",
    quotaErrorDeepl: "تم تجاوز الحصة الشهرية المجانية لـ DeepL.",
    speechError: "تعذّر تشغيل الصوت.",
    providerLabel: {
      mymemory: "MyMemory (واجهة عامة مجانية)",
      deepl: "DeepL API",
      browser: "محلي بالمتصفح",
    },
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

  const [deeplConfigured, setDeeplConfigured] = useState(false);
  const [serverChecked, setServerChecked] = useState(false);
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
  const [speechRate, setSpeechRate] = useState<number>(1.0);
  const [speakingTarget, setSpeakingTarget] = useState<"source" | "result" | null>(null);
  const [copied, setCopied] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  const browserReady = browserSupported && browserAvailability === "available";

  const availableEngines: TranslatorEngine[] = [
    ...(deeplConfigured ? (["deepl"] as const) : []),
    "mymemory",
    ...(browserReady ? (["browser"] as const) : []),
  ];

  const activeEngine: TranslatorEngine = (() => {
    if (preferredEngine && availableEngines.includes(preferredEngine)) {
      return preferredEngine;
    }
    if (deeplConfigured) return "deepl";
    if (browserReady) return "browser";
    return "mymemory";
  })();

  useEffect(() => {
    let active = true;
    fetch("/api/translate", { cache: "no-store" })
      .then((res) => res.json())
      .then((data: { deeplConfigured?: boolean }) => {
        if (!active) return;
        setDeeplConfigured(Boolean(data.deeplConfigured));
        setServerChecked(true);
      })
      .catch(() => {
        if (!active) return;
        setDeeplConfigured(false);
        setServerChecked(true);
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

  const handleSelectEngine = (engine: TranslatorEngine) => {
    if (engine !== activeEngine) {
      setPreferredEngine(engine);
      setConsent(false);
      setErrorMsg(null);
    }
  };

  const handleSpeak = (target: "source" | "result", content: string, langCode: string) => {
    const trimmed = content.trim();
    if (!trimmed) {
      setErrorMsg(t.emptyError);
      return;
    }
    setErrorMsg(null);
    const langInfo = getLanguageByCode(langCode);
    setSpeakingTarget(target);
    speakText({
      text: trimmed,
      lang: langInfo.speechTag,
      rate: speechRate,
      onStart: () => setSpeakingTarget(target),
      onEnd: () => setSpeakingTarget(null),
      onError: () => {
        setSpeakingTarget(null);
        setErrorMsg(t.speechError);
      },
    });
  };

  const handleStopSpeech = () => {
    stopSpeaking();
    setSpeakingTarget(null);
  };

  const handleCopy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard permission restrictions silently.
    }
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
    if (activeEngine !== "browser" && !consent) {
      setErrorMsg(t.consentError);
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    handleStopSpeech();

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
          provider: activeEngine,
          consentToExternalSend: true,
        }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        code?: string;
        translatedText?: string;
      };

      if (!response.ok || !data.ok || typeof data.translatedText !== "string") {
        if (data.code === "QUOTA_EXCEEDED") {
          setErrorMsg(
            activeEngine === "deepl" ? t.quotaErrorDeepl : t.quotaErrorMymemory,
          );
        } else {
          setErrorMsg(t.genericError);
        }
        return;
      }

      setResult({ text: data.translatedText, lang: destLang, engine: activeEngine });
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

  const sourceInfo = getLanguageByCode(sourceLang);
  const resultInfo = result ? getLanguageByCode(result.lang) : null;

  return (
    <section
      id="translator"
      className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8"
    >
      <div className="card-base rounded-2xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant={serverChecked ? "success" : "neutral"}>
            {!serverChecked
              ? t.badgeChecking
              : activeEngine === "deepl"
                ? t.badgeDeepl
                : activeEngine === "browser"
                  ? t.badgeBrowserReady
                  : t.badgeMymemory}
          </Badge>

          {availableEngines.length > 1 ? (
            <div className="flex flex-wrap items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-0.5">
              {availableEngines.map((engine) => {
                const label =
                  engine === "deepl"
                    ? t.engineDeepl
                    : engine === "browser"
                      ? t.engineBrowser
                      : t.engineMymemory;
                return (
                  <button
                    key={engine}
                    type="button"
                    onClick={() => handleSelectEngine(engine)}
                    aria-pressed={activeEngine === engine}
                    className={`cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                      activeEngine === engine
                        ? "bg-[var(--brand-primary)] text-white"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>

        <h2 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
          {t.title}
        </h2>
        <p className="mt-1.5 text-sm text-[var(--text-secondary)]">{t.subtitle}</p>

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
            {activeEngine !== "browser" ? (
              <label className="flex cursor-pointer items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(event) => setConsent(event.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--brand-primary)]"
                />
                <span>
                  {activeEngine === "deepl" ? t.consentDeepl : t.consentMymemory}
                </span>
              </label>
            ) : (
              <span className="text-xs text-[var(--text-tertiary)]">
                {t.browserLocalNote}
              </span>
            )}
            <span className="font-mono text-[11px] text-[var(--text-tertiary)]">
              {text.length} / {MAX_LENGTH}
            </span>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleTranslate}
              disabled={loading}
              className="brand-gradient-bg cursor-pointer rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? t.translating : t.translateBtn}
            </button>

            {speakingTarget === "source" ? (
              <button
                type="button"
                onClick={handleStopSpeech}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--status-danger-fg)]/40 bg-[var(--status-danger-bg)] px-4 py-2.5 text-xs font-semibold text-[var(--status-danger-fg)]"
              >
                <StopIcon className="h-3.5 w-3.5" />
                {t.stopBtn}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleSpeak("source", text, sourceLang)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)]"
              >
                <VolumeIcon className="h-3.5 w-3.5 text-[var(--brand-accent)]" />
                {t.speakSourceBtn}
              </button>
            )}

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

          <div
            role="group"
            aria-label={t.speedLabel}
            className="flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-0.5 text-[11px]"
          >
            <span className="px-2 font-medium text-[var(--text-tertiary)]">
              {t.speedLabel}
            </span>
            {SPEED_OPTIONS.map((rate) => (
              <button
                key={rate}
                type="button"
                onClick={() => setSpeechRate(rate)}
                aria-pressed={speechRate === rate}
                className={`cursor-pointer rounded-lg px-2 py-1 font-mono font-semibold transition-colors ${
                  speechRate === rate
                    ? "bg-[var(--brand-primary-soft)] text-[var(--brand-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {rate}x
              </button>
            ))}
          </div>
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
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-medium text-[var(--text-tertiary)]">
                {t.resultLabel} · {resultInfo.name[uiLocale]}
              </p>
              <Badge variant="neutral">{t.providerLabel[result.engine]}</Badge>
            </div>
            <p
              dir={resultInfo.direction}
              lang={resultInfo.code}
              className="mt-2 text-lg font-semibold leading-relaxed text-[var(--text-primary)]"
            >
              {result.text}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {speakingTarget === "result" ? (
                <button
                  type="button"
                  onClick={handleStopSpeech}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--status-danger-fg)]/40 bg-[var(--status-danger-bg)] px-4 py-2 text-xs font-semibold text-[var(--status-danger-fg)]"
                >
                  <StopIcon className="h-3.5 w-3.5" />
                  {t.stopBtn}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => handleSpeak("result", result.text, result.lang)}
                  className="brand-gradient-bg inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white shadow-sm hover:opacity-95"
                >
                  <VolumeIcon className="h-3.5 w-3.5" />
                  {t.speakBtn}
                </button>
              )}

              <button
                type="button"
                onClick={handleCopy}
                className="cursor-pointer rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)]"
              >
                {copied ? t.copiedBtn : t.copyBtn}
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
