import type { Metadata } from "next";
import Link from "next/link";
import { entryLocale } from "@/content/locales";
import { site } from "@/content/site";
import { getDictionaryFor } from "@/lib/i18n/get-dictionary";
import { Analytics } from "@/lib/platform/analytics";
import { fontVariables } from "@/lib/platform/fonts";
import { themeOverride } from "@/lib/review-overrides";
import "./globals.css";

// Served for every unmatched URL, outside app/[lang], so it cannot know the
// visitor's locale: it speaks the entry locale and links to "/".
const dict = getDictionaryFor(entryLocale);

export const metadata: Metadata = {
  // Outside the layout, so it builds the title template on its own.
  title: `${dict.notFoundTitle} · ${site.name}`,
};

export default function GlobalNotFound() {
  return (
    // Outside the layout, so it applies the theme override on its own.
    <html
      lang={entryLocale}
      data-theme={themeOverride()}
      className={`${fontVariables} antialiased`}
    >
      <body className="flex min-h-dvh items-center py-(--spacing-module)">
        {/* The message alone, ink on the paper, centred in the viewport. The
            face and the h1 are set inline, so the face reads as the first
            words of the message: same line, family, size and colour. Its ツ
            comes from the kana face (lib/platform/fonts.ts). */}
        <main className="mx-(--spacing-gutter) w-full max-w-frame px-(--spacing-group) sm:px-(--spacing-module) lg:mx-auto">
          {/* Read as one image with a name, not symbol by symbol. */}
          <div
            role="img"
            aria-label={dict.notFoundFaceLabel}
            className="mr-[0.3em] inline text-display font-semibold tracking-(--tracking-display) whitespace-nowrap"
          >
            {dict.notFoundFace}
          </div>
          <h1 className="inline text-display font-semibold tracking-(--tracking-display)">
            {dict.notFoundMessage}
          </h1>
          {/* A link like the footer's: the site's own link style (size,
              colour, hairline underline, hover and focus), nothing added. */}
          <Link href="/" className="mt-(--spacing-module) block w-fit">
            {dict.notFoundAction}
          </Link>
        </main>
        {/* Counts the visits that end here, told apart by the page title. */}
        <Analytics />
      </body>
    </html>
  );
}
