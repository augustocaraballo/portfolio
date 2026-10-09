import { locales, type Locale } from "@/content/locales";
import { caseIds, routes, type CaseId } from "@/content/routes";

function inEachLocale(path: (lang: Locale) => string): Record<Locale, string> {
  return Object.fromEntries(
    locales.map((lang) => [lang, path(lang)]),
  ) as Record<Locale, string>;
}

/** The path of the About in a language. */
export function aboutPath(lang: Locale): string {
  return `/${lang}/${routes.about[lang]}`;
}

/** The path of a case in a language. */
export function casePath(lang: Locale, id: CaseId): string {
  return `/${lang}/work/${routes.cases[id][lang]}`;
}

/** Every page of the site, with its path in each language. */
export const pagePaths: Record<Locale, string>[] = [
  inEachLocale((lang) => `/${lang}`),
  inEachLocale(aboutPath),
  ...caseIds.map((id) => inEachLocale((lang) => casePath(lang, id))),
];

/** Maps each path in one language to the same page in another. */
export function equivalentPaths(
  from: Locale,
  to: Locale,
): Record<string, string> {
  return Object.fromEntries(pagePaths.map((page) => [page[from], page[to]]));
}

/** The case whose slug in `lang` is `slug`, or undefined. */
export function caseIdFor(lang: Locale, slug: string): CaseId | undefined {
  return caseIds.find((id) => routes.cases[id][lang] === slug);
}
