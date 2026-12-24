"use client";

import { useAppPreferences } from "@/components/providers/AppPreferencesProvider";
import { ShieldIcon } from "@/components/ui/Icons";

export function AppFooter() {
  const { dict, dir } = useAppPreferences();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas-alt)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-xs text-[var(--text-tertiary)] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p className="font-medium text-[var(--text-secondary)]">{dict.footerNote}</p>
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5">
            <ShieldIcon className="h-3.5 w-3.5 text-[var(--brand-accent)]" />
            {dict.footerGithubNote}
          </span>
          <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
            {dir === "rtl" ? dict.rtlIndicator : dict.ltrIndicator}
          </span>
        </div>
      </div>
    </footer>
  );
}
