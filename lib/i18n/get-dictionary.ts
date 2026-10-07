import type { Dictionary } from "@/content/dictionary";
import { ui as en } from "@/content/en/ui";
import { ui as es } from "@/content/es/ui";
import type { Locale } from "@/content/locales";
import { getLocale } from "@/lib/platform/locale";

// Record<Locale, …> fails the typecheck if a locale has no dictionary.
const dictionaries: Record<Locale, Dictionary> = { es, en };

/** Interface texts in the locale of the current route. */
export async function getDictionary(): Promise<Dictionary> {
  return getDictionaryFor(await getLocale());
}

/** Interface texts in a given locale, for code outside app/[lang]. */
export function getDictionaryFor(locale: Locale): Dictionary {
  return dictionaries[locale];
}
