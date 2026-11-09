/**
 * Every interface text, by key. Both languages must provide all of them:
 * a missing or misspelled key in content/<lang>/ui.ts fails the typecheck.
 */
export type Dictionary = {
  skipLink: string;
  navLabel: string;
  navWork: string;
  /**
   * navWork as shown on a phone, where the header row is short; navWork stays
   * its accessible name, so this must be how navWork starts (WCAG 2.5.3).
   */
  navWorkShort: string;
  navAbout: string;
  navCv: string;
  /** Accessible name of the language selector. */
  languageLabel: string;
  /** Visible text of the welcome's email button. */
  emailLabel: string;
  /** Its accessible name: what it does, with the visible text in it. */
  emailCopyLabel: string;
  /** Status announced once the address is copied. */
  emailCopied: string;
  /** Visible text of the footer's email button. */
  footerEmail: string;
  /** Its accessible name, with the visible text in it. */
  footerEmailCopy: string;
  footerLinkedin: string;
  footerSource: string;
  /** Hidden from sight, read after links that open a new tab. */
  newTabNotice: string;
  /** Heading of the case index on the home page. */
  casesHeading: string;
  sectionIndexLabel: string;
  otherCases: string;
  /** Above a page whose body fell back to the other language. */
  translationPending: string;
  /** Link in that notice to the page in the language of its body. */
  translationPendingLink: string;
  notFoundTitle: string;
  /** A text face above the 404 heading, shown as an image. */
  notFoundFace: string;
  /** What a screen reader announces for that face. */
  notFoundFaceLabel: string;
  notFoundMessage: string;
  notFoundAction: string;
  /** The video button's accessible name while it plays. */
  videoPause: string;
  /** Its accessible name while it is paused, or before it starts. */
  videoPlay: string;
  /** The video's restart button: back to the start, playing. */
  videoRestart: string;
  consentNotice: string;
};
