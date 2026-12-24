"use client";

import { LANGUAGES, getLanguageByCode } from "@/config/languages";
import { LEVEL_ORDER, getLevelSample } from "@/config/level-samples";
import { useAppPreferences } from "@/components/providers/AppPreferencesProvider";
import { Badge } from "@/components/ui/Badge";
import {
  CheckCircleIcon,
  CompassIcon,
  SparklesIcon,
  VolumeIcon,
} from "@/components/ui/Icons";

export function HeroSection() {
  const {
    uiLocale,
    dict,
    nativeLanguage,
    targetLanguage,
    level,
    setNativeLanguage,
    setTargetLanguage,
    setLevel,
  } = useAppPreferences();

  const selectedTarget = getLanguageByCode(targetLanguage);
  const selectedNative = getLanguageByCode(nativeLanguage);
  const sample = getLevelSample(targetLanguage, level);

  return (
    <section id="top" className="hero-aura relative overflow-hidden">
      <div
        aria-hidden="true"
        className="subtle-grid pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-12 sm:px-6 sm:pb-16 sm:pt-16 lg:px-8 lg:pt-20">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Badge variant="brand" className="mb-5">
              <SparklesIcon className="h-3.5 w-3.5" />
              {dict.heroBadge}
            </Badge>

            <h1 className="text-balance text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:leading-[1.15]">
              {dict.heroTitleStart}
              <span className="brand-gradient-text">{dict.heroTitleAccent}</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {dict.heroSubtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#voice-preview"
                className="brand-gradient-bg inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-md transition-opacity hover:opacity-95"
              >
                <VolumeIcon className="h-4 w-4" />
                {dict.ctaTryVoice}
              </a>
              <a
                href="#module-roadmap"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
              >
                <CompassIcon className="h-4 w-4 text-[var(--brand-accent)]" />
                {dict.ctaExploreModules}
              </a>
            </div>

            <div className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 p-4">
              <div className="flex items-start gap-3">
                <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--status-success-fg)]" />
                <div>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    {dict.honestyBannerTitle}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                    {dict.honestyBannerBody}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="card-base rounded-2xl p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--brand-accent)]">
                    Quick Setup
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[var(--text-primary)]">
                    {selectedNative.nativeName} → {selectedTarget.nativeName}
                  </p>
                </div>
                <Badge variant={selectedTarget.direction === "rtl" ? "accent" : "neutral"}>
                  {selectedTarget.direction.toUpperCase()}
                </Badge>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="native-lang-select"
                    className="block text-xs font-medium text-[var(--text-secondary)]"
                  >
                    {dict.nativeLangLabel}
                  </label>
                  <select
                    id="native-lang-select"
                    value={nativeLanguage}
                    onChange={(event) => setNativeLanguage(event.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                  >
                    {LANGUAGES.map((lang) => (
                      <option key={lang.code} value={lang.code}>
                        {lang.nativeName} — {lang.name[uiLocale]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="target-lang-select"
                    className="block text-xs font-medium text-[var(--text-secondary)]"
                  >
                    {dict.targetLangLabel}
                  </label>
                  <select
                    id="target-lang-select"
                    value={targetLanguage}
                    onChange={(event) => setTargetLanguage(event.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                  >
                    {LANGUAGES.map((lang) => (
                      <option key={lang.code} value={lang.code}>
                        {lang.nativeName} — {lang.name[uiLocale]}
                      </option>
                    ))}
                  </select>
                  <p className="mt-1.5 text-xs text-[var(--text-tertiary)]">
                    {selectedTarget.scriptNote[uiLocale]}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium text-[var(--text-secondary)]">
                    {dict.levelLabel}
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {LEVEL_ORDER.map((item) => {
                      const active = level === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setLevel(item)}
                          aria-pressed={active}
                          className={`cursor-pointer rounded-xl border px-2.5 py-2 text-xs font-semibold transition-colors ${
                            active
                              ? "border-[var(--brand-primary)] bg-[var(--brand-primary-soft)] text-[var(--brand-primary)]"
                              : "border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                          }`}
                        >
                          {dict.levels[item]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas-alt)] p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[11px] font-medium text-[var(--text-tertiary)]">
                      {selectedTarget.regionHint[uiLocale]}
                    </p>
                    <Badge variant="brand">{dict.levels[level]}</Badge>
                  </div>
                  <p
                    dir={selectedTarget.direction}
                    lang={selectedTarget.code}
                    className="mt-1.5 text-base font-semibold text-[var(--text-primary)]"
                  >
                    {sample.phrase}
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {sample.meaning[uiLocale]}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
