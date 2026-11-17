export const locales = ["id", "en", "ja"] as const;
export type Locale = (typeof locales)[number];

export const languageNames: Record<Locale, string> = { id: "Bahasa Indonesia", en: "English", ja: "日本語" };

export function copy(locale: Locale, id: string, en: string, ja: string) {
  return { id, en, ja }[locale];
}

export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}

export function localPath(path: string, locale: Locale) {
  if (locale === "id" || !path.startsWith("/") || path.startsWith("//")) return path;
  if (path === "/") return `/${locale}`;
  return `/${locale}${path.startsWith("/#") ? path.slice(1) : path}`;
}

export function localeAlternates(path: string) {
  return { id: path, en: localPath(path, "en"), ja: localPath(path, "ja"), "x-default": path };
}
