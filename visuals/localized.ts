import type { Locale } from "@/content/locales";
import type { Localized } from "./types";

function isPerLanguage<T>(value: Localized<T>): value is { es: T; en?: T } {
  return typeof value === "object" && value !== null && "es" in value;
}

/** Every language's source: one, or one per language. */
export function allLocalized<T>(value: Localized<T>): T[] {
  if (!isPerLanguage(value)) return [value];
  return value.en ? [value.es, value.en] : [value.es];
}

/** The source for a language; a missing English one falls back to Spanish. */
export function resolveLocalized<T>(value: Localized<T>, lang: Locale): T {
  if (!isPerLanguage(value)) return value;
  return (lang === "en" ? value.en : undefined) ?? value.es;
}
