import type { Metadata } from "next";
import Link from "next/link";
import { entryLocale } from "@/content/locales";
import { getDictionaryFor } from "@/lib/i18n/get-dictionary";
import "./globals.css";

// Served for every unmatched URL, outside app/[lang], so it cannot know the
// visitor's locale: it speaks the entry locale and links to "/".
const dict = getDictionaryFor(entryLocale);

export const metadata: Metadata = {
  title: dict.notFoundTitle,
};

export default function GlobalNotFound() {
  return (
    <html lang={entryLocale}>
      <body>
        <main>
          <h1>{dict.notFoundMessage}</h1>
          <Link href="/">{dict.notFoundAction}</Link>
        </main>
      </body>
    </html>
  );
}
