"use client";

import { Fragment } from "react";
import { languageNames, type Locale } from "@/content/locales";
import { Link } from "@/lib/platform/link";
import { usePathname } from "@/lib/platform/navigation";

type LanguageToggleProps = {
  current: Locale;
  /** For each language, every path of the site mapped to that language's. */
  equivalents: Record<Locale, Record<string, string>>;
  /** Accessible name of the selector ("Idioma" / "Language"). */
  label: string;
};

/**
 * Both languages, always in the same order. The current one is text marked
 * with aria-current; the other links to the same page in that language.
 * Pages are prerendered with their pathname, so the href is in the HTML.
 */
export function LanguageToggle({
  current,
  equivalents,
  label,
}: LanguageToggleProps) {
  const pathname = usePathname();

  return (
    <nav aria-label={label}>
      {languageNames.map(({ lang, name }, index) => (
        <Fragment key={lang}>
          {index > 0 && <span aria-hidden="true"> · </span>}
          {lang === current ? (
            <span lang={lang} aria-current="true">
              {name}
            </span>
          ) : (
            <Link
              // Every page exists in both languages; the home is a safe default.
              href={equivalents[lang][pathname] ?? `/${lang}`}
              hrefLang={lang}
              lang={lang}
            >
              {name}
            </Link>
          )}
        </Fragment>
      ))}
    </nav>
  );
}
