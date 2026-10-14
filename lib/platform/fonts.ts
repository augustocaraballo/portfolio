import { Hanken_Grotesk, M_PLUS_1_Code } from "next/font/google";
import localFont from "next/font/local";

// Self-hosted at build time by next/font: no request to Google, no layout
// shift. Latin covers Spanish and English.

/** Headings, interface and reading text. */
const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
});

/**
 * Hanken's real italic, only at the regular weight: the one emphasis the
 * copy uses (the quote in case 1). A variable Google font takes a single
 * style per call, so the italic is its own face. Not preloaded: the browser
 * downloads it only on a page whose text asks for it.
 */
const hankenItalic = Hanken_Grotesk({
  variable: "--font-hanken-italic",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  preload: false,
});

/** The technical voice: year, tags, labels and metadata. */
const mPlusCode = M_PLUS_1_Code({
  variable: "--font-m-plus-code",
  subsets: ["latin"],
});

/**
 * The 404 face's ツ, the only Japanese character on the site. One glyph of
 * M PLUS 1 (the proportional sibling of the technical voice, SIL OFL 1.1),
 * subset by Google Fonts with text=ツ: 1.4 KB, never preloaded, and limited
 * to U+30C4 so it can only ever draw that character. Without it the glyph
 * would come from whatever Japanese font the visitor's system has.
 */
const kana = localFont({
  src: "./fonts/m-plus-1-tsu.woff2",
  variable: "--font-kana",
  weight: "100 900",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+30C4" }],
});

/** Classes that define the font variables; put them on <html>. */
export const fontVariables = [hanken, hankenItalic, mPlusCode, kana]
  .map((font) => font.variable)
  .join(" ");
