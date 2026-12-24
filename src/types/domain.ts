export type UiLocale = "ja" | "en" | "ar";

export type TextDirection = "ltr" | "rtl";

export type ThemeMode = "dark" | "light";

export type ProficiencyLevel = "beginner" | "elementary" | "intermediate" | "advanced";

export type ModuleStatus = "available" | "preview" | "planned";

export type CulturalRiskLevel = "casual" | "caution" | "sensitive";

export interface LanguageOption {
  code: string;
  name: Record<UiLocale, string>;
  nativeName: string;
  speechTag: string;
  direction: TextDirection;
  regionHint: Record<UiLocale, string>;
  samplePhrase: string;
  samplePronunciation: string;
  sampleMeaning: Record<UiLocale, string>;
  scriptNote: Record<UiLocale, string>;
}

export interface NavigationModule {
  id:
    | "home"
    | "languages"
    | "dashboard"
    | "vocabulary"
    | "grammar"
    | "ai-chat"
    | "voice"
    | "culture"
    | "history"
    | "settings";
  icon:
    | "home"
    | "globe"
    | "dashboard"
    | "book"
    | "sparkles"
    | "chat"
    | "mic"
    | "compass"
    | "history"
    | "settings";
  status: ModuleStatus;
  href?: string;
  label: Record<UiLocale, string>;
  summary: Record<UiLocale, string>;
  phase: 1 | 2 | 3;
  freeTierReady: boolean;
  plannedFeatures: Record<UiLocale, string[]>;
}

export interface CultureEntry {
  id: string;
  languageCode: string;
  category: "slang" | "youth" | "meme" | "nuance" | "taboo";
  riskLevel: CulturalRiskLevel;
  expression: string;
  reading?: string;
  regionAndEra: Record<UiLocale, string>;
  meaning: Record<UiLocale, string>;
  background: Record<UiLocale, string>;
  caution: Record<UiLocale, string>;
  safeAlternative: string;
  safeAlternativeNote: Record<UiLocale, string>;
}

export interface UserPreferences {
  theme: ThemeMode;
  uiLocale: UiLocale;
  nativeLanguage: string;
  targetLanguage: string;
  level: ProficiencyLevel;
}
