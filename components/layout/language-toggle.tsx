"use client";

import { languageNames, type Locale } from "@/content/locales";
import { Link } from "@/lib/platform/link";
import { usePathname } from "@/lib/platform/navigation";
import { ShortLabel } from "./short-label";

type LanguageToggleProps = {
  current: Locale;
  /** For each language, every path of the site mapped to that language's. */
  equivalents: Record<Locale, Record<string, string>>;
  /** Accessible name of the selector ("Idioma" / "Language"). */
  label: string;
};

/**
 * Both languages, always in the same order, with the main navigation's
 * pattern (.site-nav) and a shorter gap of its own (.language-list): the
 * current one is text with the warm bar, marked with aria-current; the
 * other links to the same page in that language. On a phone each shows its
 * code (EN, ES) and keeps its full name as the accessible name. Pages are
 * prerendered with their pathname, so the href is in the HTML.
 */
export function LanguageToggle({
  current,
  equivalents,
  label,
}: LanguageToggleProps) {
  const pathname = usePathname();

  return (
    <nav aria-label={label}>
      <ul className="site-nav language-list">
        {languageNames.map(({ lang, name, short }) => (
          <li key={lang}>
            {lang === current ? (
              <span lang={lang} aria-current="true">
                <ShortLabel short={short} full={name} />
              </span>
            ) : (
              <Link
                // Every page exists in both languages; the home is a safe default.
                href={equivalents[lang][pathname] ?? `/${lang}`}
                hrefLang={lang}
                lang={lang}
              >
                <ShortLabel short={short} full={name} />
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
