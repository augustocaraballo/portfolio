import {
  Hanken_Grotesk,
  M_PLUS_1_Code,
  Source_Serif_4,
} from "next/font/google";
import localFont from "next/font/local";

// Self-hosted at build time by next/font: no request to Google, no layout
// shift. Latin covers Spanish and English.

/** Headings, interface and labels. */
const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
});

/** Reading text. */
const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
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
export const fontVariables = [hanken, sourceSerif, mPlusCode, kana]
  .map((font) => font.variable)
  .join(" ");
