import { LANGUAGE_CODE_SET } from "@/config/languages";
import type { ProficiencyLevel, ThemeMode, UiLocale } from "@/types/domain";

const VALID_LOCALES = new Set<UiLocale>(["ja", "en", "ar"]);
const VALID_THEMES = new Set<ThemeMode>(["dark", "light"]);
const VALID_LEVELS = new Set<ProficiencyLevel>([
  "beginner",
  "elementary",
  "intermediate",
  "advanced",
]);

export function sanitizeUiLocale(value: unknown, fallback: UiLocale = "ja"): UiLocale {
  return typeof value === "string" && VALID_LOCALES.has(value as UiLocale)
    ? (value as UiLocale)
    : fallback;
}

export function sanitizeThemeMode(value: unknown, fallback: ThemeMode = "dark"): ThemeMode {
  return typeof value === "string" && VALID_THEMES.has(value as ThemeMode)
    ? (value as ThemeMode)
    : fallback;
}

export function sanitizeLevel(
  value: unknown,
  fallback: ProficiencyLevel = "beginner",
): ProficiencyLevel {
  return typeof value === "string" && VALID_LEVELS.has(value as ProficiencyLevel)
    ? (value as ProficiencyLevel)
    : fallback;
}

export function sanitizeLanguageCode(value: unknown, fallback: string): string {
  return typeof value === "string" && LANGUAGE_CODE_SET.has(value) ? value : fallback;
}

/**
 * Reusable text length/control-character validator for future API routes.
 */
export function sanitizeUserTextInput(input: unknown, maxLength = 500): string | null {
  if (typeof input !== "string") return null;
  const cleaned = input.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
  if (!cleaned || cleaned.length > maxLength) return null;
  return cleaned;
}
