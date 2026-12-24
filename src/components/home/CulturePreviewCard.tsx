"use client";

import { useState } from "react";
import { SAMPLE_CULTURE_ENTRIES } from "@/config/sample-culture";
import { useAppPreferences } from "@/components/providers/AppPreferencesProvider";
import { Badge } from "@/components/ui/Badge";
import { AlertIcon, ChevronDownIcon, CompassIcon } from "@/components/ui/Icons";
import type { CulturalRiskLevel } from "@/types/domain";

const RISK_VARIANT: Record<CulturalRiskLevel, "success" | "warning" | "danger"> = {
  casual: "success",
  caution: "warning",
  sensitive: "danger",
};

export function CulturePreviewCard() {
  const { uiLocale, dict } = useAppPreferences();
  const [openId, setOpenId] = useState<string | null>(SAMPLE_CULTURE_ENTRIES[0]?.id ?? null);

  return (
    <section
      id="culture-preview"
      className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <Badge variant="accent">
            <CompassIcon className="h-3.5 w-3.5" />
            {dict.cultureBadge}
          </Badge>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            {dict.cultureTitle}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            {dict.cultureSubtitle}
          </p>
        </div>
        <p className="text-xs text-[var(--text-tertiary)]">{dict.culturePolicyNote}</p>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {SAMPLE_CULTURE_ENTRIES.map((entry) => {
          const isOpen = openId === entry.id;
          return (
            <article
              key={entry.id}
              className="card-base card-interactive flex flex-col rounded-2xl p-5"
            >
              <div className="flex items-start justify-between gap-2">
                <Badge variant={RISK_VARIANT[entry.riskLevel]}>
                  {entry.riskLevel !== "casual" ? <AlertIcon className="h-3 w-3" /> : null}
                  {dict.cultureRiskLabels[entry.riskLevel]}
                </Badge>
                <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-2 py-0.5 text-[11px] font-semibold uppercase text-[var(--text-tertiary)]">
                  {entry.category}
                </span>
              </div>

              <h3 className="mt-4 text-lg font-bold text-[var(--text-primary)]">
                {entry.expression}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {entry.meaning[uiLocale]}
              </p>

              <p className="mt-3 text-xs text-[var(--text-tertiary)]">
                <span className="font-semibold text-[var(--text-secondary)]">
                  {dict.cultureRegionLabel}:
                </span>{" "}
                {entry.regionAndEra[uiLocale]}
              </p>

              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : entry.id)}
                aria-expanded={isOpen}
                className="mt-4 inline-flex cursor-pointer items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
              >
                <span>{isOpen ? dict.cultureHideDetails : dict.cultureShowDetails}</span>
                <ChevronDownIcon
                  className={`h-4 w-4 text-[var(--text-tertiary)] transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isOpen ? (
                <div className="mt-4 space-y-3 border-t border-[var(--border-subtle)] pt-4 text-xs leading-relaxed">
                  <div>
                    <p className="font-semibold text-[var(--text-primary)]">
                      {dict.cultureBackgroundLabel}
                    </p>
                    <p className="mt-1 text-[var(--text-secondary)]">
                      {entry.background[uiLocale]}
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-[var(--status-warning-fg)]">
                      {dict.cultureCautionLabel}
                    </p>
                    <p className="mt-1 text-[var(--text-secondary)]">
                      {entry.caution[uiLocale]}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[var(--status-success-fg)]/25 bg-[var(--status-success-bg)] p-3">
                    <p className="font-semibold text-[var(--status-success-fg)]">
                      {dict.cultureSafeAltLabel}: {entry.safeAlternative}
                    </p>
                    <p className="mt-1 text-[var(--text-secondary)]">
                      {entry.safeAlternativeNote[uiLocale]}
                    </p>
                  </div>
                </div>
              ) : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}
