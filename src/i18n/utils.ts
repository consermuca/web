import { DEFAULT_LOCALE, LOCALES, LOCALE_META, type Locale } from "./locales";
import { ui, type UIKey } from "./ui";

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function getLangFromUrl(url: URL): Locale {
  const [, first] = url.pathname.split("/");
  return isLocale(first) ? first : DEFAULT_LOCALE;
}

export function useTranslations(lang: Locale) {
  const dictionary = ui[lang];
  const fallback = ui[DEFAULT_LOCALE];
  return (key: UIKey): string => dictionary[key] ?? fallback[key] ?? key;
}

export function stripLocale(pathname: string): string {
  const parts = pathname.split("/");
  if (isLocale(parts[1])) {
    const rest = parts.slice(2).join("/");
    return `/${rest}`.replace(/\/+$/, "") || "/";
  }
  return pathname || "/";
}

export function localizePath(lang: Locale, path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (lang === DEFAULT_LOCALE) return clean || "/";
  return `/${lang}${clean === "/" ? "/" : clean}`;
}

export function getLanguageLinks(pathname: string) {
  const basePath = stripLocale(pathname);
  return LOCALES.map((locale) => ({
    locale,
    ...LOCALE_META[locale],
    href: localizePath(locale, basePath),
  }));
}

export function getLocaleMeta(lang: Locale) {
  return LOCALE_META[lang];
}
