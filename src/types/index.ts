export type LanguageId = "odia" | "hindi" | "english";

export interface Language {
  id: LanguageId;
  label: string;
  nativeLabel: string;
  speechCode: string;
}

export const SUPPORTED_LANGUAGES: Language[] = [
  { id: "odia", label: "Odia", nativeLabel: "ଓଡ଼ିଆ", speechCode: "or-IN" },
  { id: "hindi", label: "Hindi", nativeLabel: "हिन्दी", speechCode: "hi-IN" },
  { id: "english", label: "English", nativeLabel: "English", speechCode: "en-IN" },
];

export const DEFAULT_LANGUAGE: LanguageId = "odia";

export const LANGUAGE_STORAGE_KEY = "fva_selected_language";

export function getSavedLanguage(): LanguageId {
  if (typeof window === "undefined") {
    return DEFAULT_LANGUAGE;
  }
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved && SUPPORTED_LANGUAGES.some((l) => l.id === saved)) {
      return saved as LanguageId;
    }
  } catch {
    // localStorage may be unavailable; fall back to default
  }
  return DEFAULT_LANGUAGE;
}

export function getLanguageById(id: LanguageId): Language {
  return SUPPORTED_LANGUAGES.find((l) => l.id === id) ?? SUPPORTED_LANGUAGES[0];
}
