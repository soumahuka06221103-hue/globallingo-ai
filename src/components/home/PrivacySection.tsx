"use client";

import { useAppPreferences } from "@/components/providers/AppPreferencesProvider";
import { ShieldIcon } from "@/components/ui/Icons";

export function PrivacySection() {
  const { dict } = useAppPreferences();

  return (
    <section
      id="privacy-security"
      className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8"
    >
      <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-canvas-alt)] p-6 sm:p-10">
        <div className="flex items-center gap-2 text-[var(--brand-accent)]">
          <ShieldIcon className="h-5 w-5" />
          <span className="text-xs font-semibold uppercase tracking-wider">
            Security & Free-First Architecture
          </span>
        </div>

        <h2 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
          {dict.privacySectionTitle}
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
          {dict.privacySectionSubtitle}
        </p>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {dict.privacyPillars.map((pillar, idx) => (
            <div
              key={pillar.title}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--brand-primary-soft)] font-mono text-xs font-bold text-[var(--brand-primary)]">
                0{idx + 1}
              </span>
              <h3 className="mt-3.5 text-sm font-bold text-[var(--text-primary)]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
