/**
 * Every interface text, by key. Both languages must provide all of them:
 * a missing or misspelled key in content/<lang>/ui.ts fails the typecheck.
 */
export type Dictionary = {
  skipLink: string;
  sectionIndexLabel: string;
  otherCases: string;
  translationPending: string;
  notFoundTitle: string;
  notFoundMessage: string;
  notFoundAction: string;
  videoPause: string;
  consentNotice: string;
};
