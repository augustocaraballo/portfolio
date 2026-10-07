import type { Locale } from "./locales";

type Site = {
  name: string;
  role: string;
  /** Linked as mailto:. */
  email: string;
  linkedin: string;
  /** Path of each CV PDF in public/; null while that language does not exist. */
  cv: { es: string; en: string | null };
  /**
   * Search and Open Graph description of the home page, which has no MDX.
   * A marked gap: Augusto writes it at the end; until then it stays empty.
   */
  homeDescription: Partial<Record<Locale, string>>;
  /** Review override (section 8 of ARCHITECTURE.md); only "system" ships. */
  theme: "system" | "light" | "dark";
};

/** Single source for name, role, contacts, CV files and the theme override. */
export const site: Site = {
  name: "Augusto Caraballo",
  role: "Product Designer",
  email: "augustocaraballo116@gmail.com",
  linkedin: "https://www.linkedin.com/in/augustocaraballo",
  cv: {
    es: "/cv/Augusto-Caraballo-Product-Designer-CV-ES.pdf",
    en: null,
  },
  homeDescription: {},
  theme: "system",
};
