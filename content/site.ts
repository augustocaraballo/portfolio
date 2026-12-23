type Site = {
  name: string;
  role: string;
  /** Copied by the Email button; mailto: as the fallback. */
  email: string;
  linkedin: string;
  /** This site's repository, linked from the footer. */
  source: string;
  /** Path of each CV PDF in public/; null while that language does not exist. */
  cv: { es: string; en: string | null };
  /** Review override (section 8 of ARCHITECTURE.md); only "system" ships. */
  theme: "system" | "light" | "dark";
  /**
   * Shows the language selector in development while entryLocale is "es"
   * (section 3 of ARCHITECTURE.md); builds ignore it.
   */
  showLanguageToggle: boolean;
};

/** Single source for name, role, contacts, CV files and the theme override. */
export const site: Site = {
  name: "Augusto Caraballo",
  role: "Product Designer",
  email: "augustocaraballo116@gmail.com",
  linkedin: "https://www.linkedin.com/in/augustocaraballo",
  source: "https://github.com/augustocaraballo116-code/mi-portafolio",
  cv: {
    es: "/cv/Augusto-Caraballo-Product-Designer-CV-ES.pdf",
    en: "/cv/Augusto-Caraballo-Product-Designer-CV-EN.pdf",
  },
  theme: "system",
  showLanguageToggle: false,
};
