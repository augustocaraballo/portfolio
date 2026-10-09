import { home as en } from "@/content/en/home";
import { home as es } from "@/content/es/home";
import type { Home } from "@/content/home";
import type { Locale } from "@/content/locales";

// Record<Locale, …> fails the typecheck if a locale has no home copy.
const homes: Record<Locale, Home> = { es, en };

/** The home page's copy in a given locale. */
export function getHomeFor(locale: Locale): Home {
  return homes[locale];
}
