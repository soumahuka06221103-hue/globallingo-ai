"use client";

import { useEffect, useState } from "react";
import { NAVIGATION_MODULES } from "@/config/navigation";
import { useAppPreferences } from "@/components/providers/AppPreferencesProvider";
import { Badge } from "@/components/ui/Badge";
import { CloseIcon, ModuleIcon } from "@/components/ui/Icons";
import type { ModuleStatus, NavigationModule } from "@/types/domain";

const STATUS_VARIANT: Record<ModuleStatus, "success" | "accent" | "neutral"> = {
  available: "success",
  preview: "accent",
  planned: "neutral",
};

export function ModuleRoadmap() {
  const { uiLocale, dict } = useAppPreferences();
  const [selected, setSelected] = useState<NavigationModule | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelected(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <section
      id="module-roadmap"
      className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8"
    >
      <div className="max-w-2xl">
        <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
          {dict.roadmapTitle}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
          {dict.roadmapSubtitle}
        </p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {NAVIGATION_MODULES.map((mod) => (
          <button
            key={mod.id}
            type="button"
            onClick={() => setSelected(mod)}
            className="card-base card-interactive flex cursor-pointer flex-col rounded-2xl p-5 text-start"
          >
            <div className="flex w-full items-start justify-between gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--brand-primary)]">
                <ModuleIcon name={mod.icon} className="h-5 w-5" />
              </span>
              <Badge variant={STATUS_VARIANT[mod.status]}>
                {dict.statusLabels[mod.status]}
              </Badge>
            </div>

            <h3 className="mt-4 text-base font-bold text-[var(--text-primary)]">
              {mod.label[uiLocale]}
            </h3>
            <p className="mt-1.5 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
              {mod.summary[uiLocale]}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-3 text-[11px] font-medium text-[var(--text-tertiary)]">
              <span className="rounded-md bg-[var(--bg-canvas-alt)] px-2 py-0.5">
                {dict.phaseLabel} {mod.phase}
              </span>
              <span
                className={
                  mod.freeTierReady
                    ? "text-[var(--status-success-fg)]"
                    : "text-[var(--brand-accent)]"
                }
              >
                {mod.freeTierReady ? dict.freeReadyBadge : dict.serverAiBadge}
              </span>
            </div>
          </button>
        ))}
      </div>

      {selected ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="module-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="card-base w-full max-w-lg rounded-2xl p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--brand-primary-soft)] text-[var(--brand-primary)]">
                  <ModuleIcon name={selected.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h3
                    id="module-modal-title"
                    className="text-lg font-bold text-[var(--text-primary)]"
                  >
                    {selected.label[uiLocale]}
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <Badge variant={STATUS_VARIANT[selected.status]}>
                      {dict.statusLabels[selected.status]}
                    </Badge>
                    <span className="text-xs text-[var(--text-tertiary)]">
                      {dict.phaseLabel} {selected.phase}
                    </span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label={dict.modalClose}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
              {selected.summary[uiLocale]}
            </p>

            {selected.status === "planned" ? (
              <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas-alt)] p-3.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                {dict.modalPlannedNotice}
              </div>
            ) : null}

            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--text-tertiary)]">
                {dict.modalFeaturesHeading}
              </p>
              <ul className="mt-2.5 space-y-2 text-sm text-[var(--text-primary)]">
                {selected.plannedFeatures[uiLocale].map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand-accent)]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="brand-gradient-bg cursor-pointer rounded-xl px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95"
              >
                {dict.modalClose}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
