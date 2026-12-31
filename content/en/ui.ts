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
  emailLabel: "augustocaraballo116@gmail.com",
  emailCopyLabel: "Copy augustocaraballo116@gmail.com",
  emailCopied: "Email copied!",
  footerEmail: "Email",
  footerEmailCopy: "Copy email",
  footerLinkedin: "LinkedIn",
  footerSource: "Site source",
  newTabNotice: "(opens in a new tab)",
  casesHeading: "Case studies",
  sectionIndexLabel: "On this page",
  otherCases: "Other case studies",
  translationPending:
    "This page hasn't been translated into English yet, so the text below is in Spanish.",
  translationPendingLink: "Go to the Spanish version",
  notFoundTitle: "Page not found",
  notFoundFace: "¯\\_(ツ)_/¯",
  notFoundFaceLabel: "Shrugging",
  notFoundMessage:
    "This page doesn't exist. If I sent you this link, the mistake is mine.",
  notFoundAction: "Go to the home page",
  videoPause: "Pause video",
  videoPlay: "Play video",
  videoRestart: "Restart video",
  consentNotice: pending("aviso de consentimiento de cookies"),
};
