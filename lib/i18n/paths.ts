import { locales, type Locale } from "@/content/locales";
import { caseIds, routes } from "@/content/routes";

function inEachLocale(path: (lang: Locale) => string): Record<Locale, string> {
  return Object.fromEntries(
    locales.map((lang) => [lang, path(lang)]),
  ) as Record<Locale, string>;
}

/** Every page of the site, with its path in each language. */
export const pagePaths: Record<Locale, string>[] = [
  inEachLocale((lang) => `/${lang}`),
  inEachLocale((lang) => `/${lang}/${routes.about[lang]}`),
  ...caseIds.map((id) =>
    inEachLocale((lang) => `/${lang}/work/${routes.cases[id][lang]}`),
  ),
];

/** Maps each path in one language to the same page in another. */
export function equivalentPaths(
  from: Locale,
  to: Locale,
): Record<string, string> {
  return Object.fromEntries(pagePaths.map((page) => [page[from], page[to]]));
}
