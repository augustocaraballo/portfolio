import type { Dictionary } from "../dictionary";
import { pending } from "../pending";

export const ui: Dictionary = {
  skipLink: "Skip to content",
  navLabel: "Main",
  navWork: "Work",
  navWorkShort: "Work",
  navAbout: "About",
  navCv: "Resume",
  languageLabel: "Language",
  emailLabel: "Email",
  emailCopyLabel: "Copy email",
  emailCopied: "Email copied!",
  footerEmail: "Email",
  footerEmailCopy: "Copy email",
  footerLinkedin: "LinkedIn",
  footerSource: "Site source",
  newTabNotice: "(opens in a new tab)",
  casesHeading: pending("título del índice de casos en el inicio"),
  sectionIndexLabel: "On this page",
  otherCases: pending("título de los enlaces a los otros casos"),
  translationPending:
    "This page hasn't been translated into English yet, so the text below is in Spanish.",
  translationPendingLink: "Go to the Spanish version",
  notFoundTitle: pending("título de la pestaña en la página 404"),
  notFoundFace: pending("cara de texto arriba del título de la página 404"),
  notFoundFaceLabel: pending(
    "lo que anuncia el lector de pantalla por la cara del 404",
  ),
  notFoundMessage: pending("mensaje de la página 404"),
  notFoundAction: pending("botón de la página 404 que lleva al inicio"),
  videoPause: pending("etiqueta del control de pausa del video"),
  videoPlay: pending("etiqueta del control para reproducir el video"),
  videoRestart: "Restart video",
  consentNotice: pending("aviso de consentimiento de cookies"),
};
