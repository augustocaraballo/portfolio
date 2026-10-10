import type { Metadata } from "next";
import Link from "next/link";
import { entryLocale } from "@/content/locales";
import { getDictionaryFor } from "@/lib/i18n/get-dictionary";
import { fontVariables } from "@/lib/platform/fonts";
import { themeOverride } from "@/lib/review-overrides";
import "./globals.css";

// Served for every unmatched URL, outside app/[lang], so it cannot know the
// visitor's locale: it speaks the entry locale and links to "/".
const dict = getDictionaryFor(entryLocale);

export const metadata: Metadata = {
  title: dict.notFoundTitle,
};

export default function GlobalNotFound() {
  return (
    // Outside the layout, so it applies the theme override on its own.
    <html
      lang={entryLocale}
      data-theme={themeOverride()}
      className={`${fontVariables} antialiased`}
    >
      <body>
        {/* The face reads as part of the message: same line, family, size
            and colour. Its ツ comes from the system's Japanese font. */}
        <main className="flex flex-wrap items-baseline gap-x-[0.5ch]">
          {/* Read as one image with a name, not symbol by symbol. */}
          <div role="img" aria-label={dict.notFoundFaceLabel}>
            {dict.notFoundFace}
          </div>
          <h1>{dict.notFoundMessage}</h1>
          <Link href="/" className="basis-full">
            {dict.notFoundAction}
          </Link>
        </main>
      </body>
    </html>
  );
}
