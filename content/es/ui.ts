import type { Dictionary } from "../dictionary";
import { pending } from "../pending";

export const ui: Dictionary = {
  skipLink: "Saltar al contenido",
  navLabel: "Principal",
  navWork: "Casos de estudio",
  navAbout: "Sobre mí",
  navCv: "CV",
  languageLabel: "Idioma",
  footerLinkedin: "LinkedIn",
  footerSource: "Código del sitio",
  newTabNotice: "(se abre en una pestaña nueva)",
  sectionIndexLabel: pending("etiqueta del índice de secciones del caso"),
  otherCases: pending("título de los enlaces a los otros casos"),
  translationPending: pending("aviso de que la traducción está pendiente"),
  notFoundTitle: pending("título de la pestaña en la página 404"),
  notFoundMessage: pending("mensaje de la página 404"),
  notFoundAction: pending("botón de la página 404 que lleva al inicio"),
  videoPause: pending("etiqueta del control de pausa del video"),
  consentNotice: pending("aviso de consentimiento de cookies"),
};
