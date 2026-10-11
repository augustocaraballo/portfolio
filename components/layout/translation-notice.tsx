import type { Dictionary } from "@/content/dictionary";
import type { Locale } from "@/content/locales";
import { Link } from "@/lib/platform/link";

type TranslationNoticeProps = {
  /** The same page in the language its body fell back to. */
  href: string;
  /** That language, for hreflang. */
  hrefLang: Locale;
  dict: Dictionary;
};

/**
 * Above a page whose body fell back to another language (section 3 of
 * docs/ARCHITECTURE.md): says so in the page's language and links to the
 * version in the body's language.
 */
export function TranslationNotice({
  href,
  hrefLang,
  dict,
}: TranslationNoticeProps) {
  // Its own strip between the header and the page, closed by its line: read
  // before the body, never mistaken for part of it.
  return (
    <div className="rule-bleed">
      <p className="page-frame py-3 text-small text-ink-muted">
        {dict.translationPending}{" "}
        <Link
          href={href}
          hrefLang={hrefLang}
          className="font-medium whitespace-nowrap text-ink"
        >
          {dict.translationPendingLink}
        </Link>
      </p>
    </div>
  );
}
