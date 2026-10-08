import type { Dictionary } from "../dictionary";
import { pending } from "../pending";

export const ui: Dictionary = {
  skipLink: "Skip to content",
  navLabel: "Main",
  navWork: "Work",
  navAbout: "About",
  navCv: "Resume",
  languageLabel: "Language",
  footerLinkedin: "LinkedIn",
  footerSource: "Site source",
  newTabNotice: "(opens in a new tab)",
  sectionIndexLabel: pending("etiqueta del índice de secciones del caso"),
  otherCases: pending("título de los enlaces a los otros casos"),
  translationPending: pending("aviso de que la traducción está pendiente"),
  notFoundTitle: pending("título de la pestaña en la página 404"),
  notFoundMessage: pending("mensaje de la página 404"),
  notFoundAction: pending("botón de la página 404 que lleva al inicio"),
  videoPause: pending("etiqueta del control de pausa del video"),
  consentNotice: pending("aviso de consentimiento de cookies"),
};
