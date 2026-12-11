export const LOCALES = ["es", "en", "fr", "de", "it"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "es";

export const LOCALE_META: Record<Locale, { label: string; short: string; htmlLang: string; ogLocale: string }> = {
  es: { label: "Español", short: "ES", htmlLang: "es", ogLocale: "es_VE" },
  en: { label: "English", short: "EN", htmlLang: "en", ogLocale: "en_US" },
  fr: { label: "Français", short: "FR", htmlLang: "fr", ogLocale: "fr_FR" },
  de: { label: "Deutsch", short: "DE", htmlLang: "de", ogLocale: "de_DE" },
  it: { label: "Italiano", short: "IT", htmlLang: "it", ogLocale: "it_IT" },
};
