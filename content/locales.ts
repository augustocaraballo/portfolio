export const locales = ["es", "en"] as const;

export type Locale = (typeof locales)[number];

/**
 * Where "/" redirects. Switch to "en" the day the English version is published
 * (see DECISIONS.md).
 */
export const entryLocale: Locale = "es";

/**
 * Where page content falls back when a translation is missing. Spanish is the
 * original, so this does not change when the entry locale does.
 */
export const fallbackLocale: Locale = "es";

/** Narrows any string (a URL segment, for example) to a supported locale. */
export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/**
 * The language selector, in a fixed order on every page so it never moves:
 * English first, the future entry locale. Each name is written in itself.
 */
export const languageNames: { lang: Locale; name: string; short: string }[] = [
  // short: shown on a phone; name stays the accessible name (WCAG 2.5.3).
  { lang: "en", name: "English", short: "EN" },
  { lang: "es", name: "Español", short: "ES" },
];
