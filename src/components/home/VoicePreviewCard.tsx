"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { getLanguageByCode } from "@/config/languages";
import { LEVEL_ORDER, getLevelSample } from "@/config/level-samples";
import { useAppPreferences } from "@/components/providers/AppPreferencesProvider";
import { Badge } from "@/components/ui/Badge";
import {
  AlertIcon,
  MicIcon,
  ShieldIcon,
  StopIcon,
  VolumeIcon,
} from "@/components/ui/Icons";
import {
  getRankedVoicesForLang,
  isSpeechSynthesisSupported,
  speakText,
  stopSpeaking,
  subscribeVoicesChanged,
} from "@/lib/speech/web-speech";

const subscribeNoop = () => () => {};

const VOICE_SELECT_LABEL = {
  ja: "使用する音声（品質の高い順に自動選択）",
  en: "Voice (auto-ranked by quality)",
  ar: "الصوت (مرتب تلقائياً حسب الجودة)",
} as const;

const VOICE_TIP = {
  ja: "※ 端末標準の音声品質に依存します。macOSは「システム設定 > アクセシビリティ > 読み上げコンテンツ」で「拡張 / プレミアム」音声を追加すると改善します。",
  en: "Quality depends on browser/OS voices. Installing Enhanced/Premium voices in OS settings improves clarity.",
  ar: "تعتمد الجودة على أصوات الجهاز. إضافة الأصوات المحسّنة من إعدادات النظام تحسّن الوضوح.",
} as const;

function getVoicesVersion(): string {
  if (!isSpeechSynthesisSupported()) return "";
  return window.speechSynthesis
    .getVoices()
    .map((v) => v.voiceURI)
    .join("|");
}

export function VoicePreviewCard() {
  const { targetLanguage, level, setLevel, uiLocale, dict } = useAppPreferences();
  const language = getLanguageByCode(targetLanguage);
  const sample = getLevelSample(targetLanguage, level);
  const sampleKey = `${targetLanguage}:${level}`;

  const speechSupported = useSyncExternalStore(
    subscribeNoop,
    isSpeechSynthesisSupported,
    () => true,
  );

  const voicesVersion = useSyncExternalStore(
    subscribeVoicesChanged,
    getVoicesVersion,
    () => "",
  );

  const rankedVoices = voicesVersion ? getRankedVoicesForLang(language.speechTag) : [];

  const [selectedVoiceByLang, setSelectedVoiceByLang] = useState<Record<string, string>>({});
  const selectedVoiceURI = selectedVoiceByLang[targetLanguage] ?? rankedVoices[0]?.voiceURI ?? "";

  const [playbackState, setPlaybackState] = useState<{
    key: string;
    status: "idle" | "speaking" | "error" | "unsupported";
  }>({ key: sampleKey, status: "idle" });

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, [sampleKey]);

  const status = playbackState.key === sampleKey ? playbackState.status : "idle";

  const handlePlay = () => {
    if (!isSpeechSynthesisSupported()) {
      setPlaybackState({ key: sampleKey, status: "unsupported" });
      return;
    }

    setPlaybackState({ key: sampleKey, status: "speaking" });
    speakText({
      text: sample.phrase,
      lang: language.speechTag,
      voiceURI: selectedVoiceURI || undefined,
      rate: 1.0,
      onStart: () => setPlaybackState({ key: sampleKey, status: "speaking" }),
      onEnd: () => setPlaybackState({ key: sampleKey, status: "idle" }),
      onError: (reason) => setPlaybackState({ key: sampleKey, status: reason }),
    });
  };

  const handleStop = () => {
    stopSpeaking();
    setPlaybackState({ key: sampleKey, status: "idle" });
  };

  return (
    <section
      id="voice-preview"
      className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8"
    >
      <div className="card-base grid gap-6 rounded-2xl p-6 sm:p-8 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="success">
              <VolumeIcon className="h-3.5 w-3.5" />
              {dict.voiceCardBadge}
            </Badge>
            <Badge variant="neutral">{language.speechTag}</Badge>
          </div>

          <h2 className="mt-4 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            {dict.voiceCardTitle}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            {dict.voiceCardSubtitle}
          </p>

          <div className="mt-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-medium text-[var(--text-tertiary)]">
                {dict.voiceSampleLabel} · {language.name[uiLocale]}
              </p>
              <div
                role="group"
                aria-label={dict.levelLabel}
                className="flex flex-wrap gap-1"
              >
                {LEVEL_ORDER.map((item) => {
                  const active = level === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setLevel(item)}
                      aria-pressed={active}
                      className={`cursor-pointer rounded-lg border px-2 py-0.5 text-[11px] font-semibold transition-colors ${
                        active
                          ? "border-[var(--brand-primary)] bg-[var(--brand-primary-soft)] text-[var(--brand-primary)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      {dict.levels[item]}
                    </button>
                  );
                })}
              </div>
            </div>
            <p
              dir={language.direction}
              lang={language.code}
              className="mt-3 text-xl font-bold leading-relaxed text-[var(--text-primary)] sm:text-2xl"
            >
              {sample.phrase}
            </p>
            <p className="mt-1.5 font-mono text-xs text-[var(--brand-accent)]">
              {sample.pronunciation}
            </p>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              {sample.meaning[uiLocale]}
            </p>
            <p className="mt-1.5 text-xs text-[var(--text-tertiary)]">
              {sample.note[uiLocale]}
            </p>

            {rankedVoices.length > 0 ? (
              <div className="mt-4">
                <label
                  htmlFor="voice-quality-select"
                  className="block text-xs font-medium text-[var(--text-secondary)]"
                >
                  {VOICE_SELECT_LABEL[uiLocale]}
                </label>
                <select
                  id="voice-quality-select"
                  value={selectedVoiceURI}
                  onChange={(event) => {
                    stopSpeaking();
                    setPlaybackState({ key: sampleKey, status: "idle" });
                    setSelectedVoiceByLang((prev) => ({
                      ...prev,
                      [targetLanguage]: event.target.value,
                    }));
                  }}
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                >
                  {rankedVoices.map((voice) => (
                    <option key={voice.voiceURI} value={voice.voiceURI}>
                      {voice.name} ({voice.lang})
                    </option>
                  ))}
                </select>
              </div>
            ) : null}

            <div className="mt-5 flex flex-wrap items-center gap-3">
              {status === "speaking" ? (
                <button
                  type="button"
                  onClick={handleStop}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--status-danger-fg)]/40 bg-[var(--status-danger-bg)] px-4 py-2.5 text-sm font-semibold text-[var(--status-danger-fg)] transition-opacity hover:opacity-90"
                >
                  <StopIcon className="h-4 w-4" />
                  {dict.voiceStopBtn}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handlePlay}
                  disabled={!speechSupported}
                  className="brand-gradient-bg inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <VolumeIcon className="h-4 w-4" />
                  {dict.voiceSpeakBtn}
                </button>
              )}

              {status === "speaking" ? (
                <span className="inline-flex items-center gap-2 text-xs font-medium text-[var(--brand-accent)]">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--brand-accent)]" />
                  {dict.voiceSpeakingLabel}
                </span>
              ) : null}
            </div>

            {status === "unsupported" || !speechSupported ? (
              <div
                role="alert"
                className="mt-4 flex items-start gap-2 rounded-xl border border-[var(--status-warning-fg)]/30 bg-[var(--status-warning-bg)] p-3 text-xs text-[var(--status-warning-fg)]"
              >
                <AlertIcon className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{dict.voiceUnsupported}</span>
              </div>
            ) : null}

            {status === "error" ? (
              <div
                role="alert"
                className="mt-4 flex items-start gap-2 rounded-xl border border-[var(--status-danger-fg)]/30 bg-[var(--status-danger-bg)] p-3 text-xs text-[var(--status-danger-fg)]"
              >
                <AlertIcon className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{dict.voiceError}</span>
              </div>
            ) : null}

            <p className="mt-4 text-xs text-[var(--text-tertiary)]">
              {dict.voiceFallbackNote}
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-[var(--text-tertiary)]">
              {VOICE_TIP[uiLocale]}
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas-alt)] p-5 lg:col-span-5">
          <div>
            <div className="flex items-center gap-2 text-[var(--brand-accent)]">
              <MicIcon className="h-4 w-4" />
              <ShieldIcon className="h-4 w-4" />
              <span className="text-xs font-semibold uppercase tracking-wide">
                Voice Privacy
              </span>
            </div>
            <h3 className="mt-3 text-base font-bold text-[var(--text-primary)]">
              {dict.voicePrivacyTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {dict.voicePrivacyItems.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand-primary)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
