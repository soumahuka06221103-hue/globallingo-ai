"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { DICTIONARIES, type UiDictionary } from "@/lib/i18n/dictionaries";
import {
  sanitizeLanguageCode,
  sanitizeLevel,
  sanitizeThemeMode,
  sanitizeUiLocale,
} from "@/lib/security/validation";
import type {
  ProficiencyLevel,
  TextDirection,
  ThemeMode,
  UiLocale,
  UserPreferences,
} from "@/types/domain";

const STORAGE_KEY = "globallingo.preferences.v1";
const PREFS_EVENT = "globallingo:preferences-change";

const DEFAULT_PREFERENCES: UserPreferences = {
  theme: "dark",
  uiLocale: "ja",
  nativeLanguage: "ja",
  targetLanguage: "en",
  level: "beginner",
};

const DEFAULT_SNAPSHOT = JSON.stringify(DEFAULT_PREFERENCES);

function readRawSnapshot(): string {
  if (typeof window === "undefined") return DEFAULT_SNAPSHOT;
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? DEFAULT_SNAPSHOT;
  } catch {
    return DEFAULT_SNAPSHOT;
  }
}

function parsePreferences(raw: string): UserPreferences {
  try {
    const parsed = JSON.parse(raw) as Partial<UserPreferences>;
    return {
      theme: sanitizeThemeMode(parsed.theme, DEFAULT_PREFERENCES.theme),
      uiLocale: sanitizeUiLocale(parsed.uiLocale, DEFAULT_PREFERENCES.uiLocale),
      nativeLanguage: sanitizeLanguageCode(
        parsed.nativeLanguage,
        DEFAULT_PREFERENCES.nativeLanguage,
      ),
      targetLanguage: sanitizeLanguageCode(
        parsed.targetLanguage,
        DEFAULT_PREFERENCES.targetLanguage,
      ),
      level: sanitizeLevel(parsed.level, DEFAULT_PREFERENCES.level),
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

function writePreferences(next: UserPreferences): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(PREFS_EVENT));
  } catch {
    // Ignore storage quota / private mode restrictions gracefully.
  }
}

function subscribePreferences(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const onStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(PREFS_EVENT, callback);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(PREFS_EVENT, callback);
  };
}

interface AppPreferencesContextValue extends UserPreferences {
  dir: TextDirection;
  dict: UiDictionary;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  setUiLocale: (locale: UiLocale) => void;
  setNativeLanguage: (code: string) => void;
  setTargetLanguage: (code: string) => void;
  setLevel: (level: ProficiencyLevel) => void;
}

const AppPreferencesContext = createContext<AppPreferencesContextValue | null>(null);

export function AppPreferencesProvider({ children }: { children: ReactNode }) {
  const rawSnapshot = useSyncExternalStore(
    subscribePreferences,
    readRawSnapshot,
    () => DEFAULT_SNAPSHOT,
  );

  const prefs = useMemo(() => parsePreferences(rawSnapshot), [rawSnapshot]);
  const dir: TextDirection = prefs.uiLocale === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = prefs.theme;
    root.lang = prefs.uiLocale;
    root.dir = dir;
  }, [prefs.theme, prefs.uiLocale, dir]);

  const updatePrefs = useCallback((patch: Partial<UserPreferences>) => {
    const current = parsePreferences(readRawSnapshot());
    writePreferences({ ...current, ...patch });
  }, []);

  const setTheme = useCallback((theme: ThemeMode) => updatePrefs({ theme }), [updatePrefs]);

  const toggleTheme = useCallback(() => {
    const current = parsePreferences(readRawSnapshot());
    writePreferences({ ...current, theme: current.theme === "dark" ? "light" : "dark" });
  }, []);

  const setUiLocale = useCallback(
    (uiLocale: UiLocale) => updatePrefs({ uiLocale }),
    [updatePrefs],
  );

  const setNativeLanguage = useCallback(
    (nativeLanguage: string) =>
      updatePrefs({ nativeLanguage: sanitizeLanguageCode(nativeLanguage, "ja") }),
    [updatePrefs],
  );

  const setTargetLanguage = useCallback(
    (targetLanguage: string) =>
      updatePrefs({ targetLanguage: sanitizeLanguageCode(targetLanguage, "en") }),
    [updatePrefs],
  );

  const setLevel = useCallback(
    (level: ProficiencyLevel) => updatePrefs({ level }),
    [updatePrefs],
  );

  const value = useMemo<AppPreferencesContextValue>(
    () => ({
      ...prefs,
      dir,
      dict: DICTIONARIES[prefs.uiLocale],
      setTheme,
      toggleTheme,
      setUiLocale,
      setNativeLanguage,
      setTargetLanguage,
      setLevel,
    }),
    [prefs, dir, setTheme, toggleTheme, setUiLocale, setNativeLanguage, setTargetLanguage, setLevel],
  );

  return (
    <AppPreferencesContext.Provider value={value}>{children}</AppPreferencesContext.Provider>
  );
}

export function useAppPreferences(): AppPreferencesContextValue {
  const context = useContext(AppPreferencesContext);
  if (!context) {
    throw new Error("useAppPreferences must be used within AppPreferencesProvider.");
  }
  return context;
}
