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
  sectionIndexLabel: "En esta página",
  otherCases: pending("título de los enlaces a los otros casos"),
  // Never shown today: Spanish is the fallback, so it never falls back.
  translationPending: "Esta página todavía no está traducida al español.",
  translationPendingLink: "Ir a la versión en inglés",
  notFoundTitle: pending("título de la pestaña en la página 404"),
  notFoundFace: pending("cara de texto arriba del título de la página 404"),
  notFoundFaceLabel: pending(
    "lo que anuncia el lector de pantalla por la cara del 404",
  ),
  notFoundMessage: pending("mensaje de la página 404"),
  notFoundAction: pending("botón de la página 404 que lleva al inicio"),
  videoPause: pending("etiqueta del control de pausa del video"),
  consentNotice: pending("aviso de consentimiento de cookies"),
};
