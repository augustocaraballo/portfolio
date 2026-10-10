import { Hanken_Grotesk, Source_Serif_4 } from "next/font/google";

// Self-hosted at build time by next/font: no request to Google, no layout
// shift. Latin covers Spanish and English; the 404 face's ツ falls back to the
// system's Japanese font on purpose (DECISIONS.md).
const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
});

/** Classes that define the font variables; put them on <html>. */
export const fontVariables = `${hanken.variable} ${sourceSerif.variable}`;
