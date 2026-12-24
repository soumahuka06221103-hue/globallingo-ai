"use client";

import { useState } from "react";
import { UI_LOCALES } from "@/config/languages";
import { useAppPreferences } from "@/components/providers/AppPreferencesProvider";
import {
  CloseIcon,
  GlobeIcon,
  MenuIcon,
  MoonIcon,
  SunIcon,
} from "@/components/ui/Icons";

export function AppHeader() {
  const { theme, toggleTheme, uiLocale, setUiLocale, dict } = useAppPreferences();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: "#voice-preview", label: dict.navVoice },
    { href: "#culture-preview", label: dict.navCulture },
    { href: "#module-roadmap", label: dict.navRoadmap },
    { href: "#privacy-security", label: dict.navPrivacy },
  ];

  return (
    <header className="glass-surface sticky top-0 z-40 border-b border-[var(--border-subtle)]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2.5 rounded-lg py-1 focus-visible:outline-2"
        >
          <span className="brand-gradient-bg flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-sm">
            <GlobeIcon className="h-5 w-5" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-bold tracking-tight text-[var(--text-primary)] sm:text-base">
              GlobalLingo <span className="brand-gradient-text">AI</span>
            </span>
            <span className="hidden text-[11px] text-[var(--text-tertiary)] sm:inline">
              {dict.brandTagline}
            </span>
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label="UI language switcher"
            className="hidden items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5 sm:flex"
          >
            {UI_LOCALES.map((loc) => {
              const active = uiLocale === loc.code;
              return (
                <button
                  key={loc.code}
                  type="button"
                  onClick={() => setUiLocale(loc.code)}
                  aria-pressed={active}
                  title={`${loc.nativeLabel} (${loc.dir.toUpperCase()})`}
                  className={`cursor-pointer rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[var(--brand-primary)] text-white"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {loc.shortCode}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? dict.themeToLight : dict.themeToDark}
            title={theme === "dark" ? dict.themeToLight : dict.themeToDark}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            {theme === "dark" ? (
              <SunIcon className="h-4 w-4" />
            ) : (
              <MoonIcon className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] md:hidden"
          >
            {menuOpen ? <CloseIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 pb-4 pt-3 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div
            role="group"
            aria-label="Mobile UI language switcher"
            className="mt-3 flex items-center gap-1.5 border-t border-[var(--border-subtle)] pt-3"
          >
            {UI_LOCALES.map((loc) => {
              const active = uiLocale === loc.code;
              return (
                <button
                  key={loc.code}
                  type="button"
                  onClick={() => setUiLocale(loc.code)}
                  aria-pressed={active}
                  className={`flex-1 cursor-pointer rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? "border-[var(--brand-primary)] bg-[var(--brand-primary)] text-white"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
                  }`}
                >
                  {loc.nativeLabel}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}
    </header>
  );
}
