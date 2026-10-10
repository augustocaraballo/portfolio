import type { Locale } from "./locales";

/**
 * The only list of pages with content. Ids are stable and link both languages;
 * slugs are the public URL segment in each language.
 */
export const routes = {
  about: { es: "about", en: "about" },
  cases: {
    "case-1": { es: "plantillas", en: "templates" },
    "case-2": { es: "skill-de-marca", en: "brand-skill" },
    "case-3": { es: "backoffice-configurable", en: "configurable-backoffice" },
  },
} as const;

export type CaseId = keyof typeof routes.cases;

export const caseIds = Object.keys(routes.cases) as [CaseId, ...CaseId[]];

/**
 * Anchor of the case index on the home page, for links from outside. "Work"
 * in the header leads to the home page itself, not to this anchor.
 */
export const casesAnchor: Record<Locale, string> = {
  es: "casos-de-estudio",
  en: "work",
};
