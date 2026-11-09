import type { Dictionary } from "../dictionary";
import { pending } from "../pending";

export const ui: Dictionary = {
  skipLink: "Saltar al contenido",
  navLabel: "Principal",
  navWork: "Casos de estudio",
  navWorkShort: "Casos",
  navAbout: "Sobre mí",
  navCv: "CV",
  languageLabel: "Idioma",
  emailLabel: "augustocaraballo116@gmail.com",
  emailCopyLabel: "Copiar augustocaraballo116@gmail.com",
  emailCopied: "¡Email copiado!",
  footerEmail: "Email",
  footerEmailCopy: "Copiar email",
  footerLinkedin: "LinkedIn",
  footerSource: "Código del sitio",
  newTabNotice: "(se abre en una pestaña nueva)",
  casesHeading: "Casos de estudio",
  sectionIndexLabel: "En esta página",
  otherCases: "Otros casos",
  // Never shown today: Spanish is the fallback, so it never falls back.
  translationPending: "Esta página todavía no está traducida al español.",
  translationPendingLink: "Ir a la versión en inglés",
  notFoundTitle: "Página no encontrada",
  notFoundFace: "¯\\_(ツ)_/¯",
  notFoundFaceLabel: "Encoge los hombros",
  notFoundMessage:
    "Esta página no existe. Si te envié este enlace, el error es mío.",
  notFoundAction: "Ir al inicio",
  videoPause: "Pausar video",
  videoPlay: "Reproducir video",
  videoRestart: "Reiniciar video",
  consentNotice: pending("aviso de consentimiento de cookies"),
};
