import type { Language } from "../context/LanguageContext";

export interface Localized<T> {
  en: T;
  ar: T;
}

export function pickLocalized<T>(value: Localized<T>, language: Language): T {
  return value[language];
}
