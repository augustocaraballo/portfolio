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
  return (
    <p>
      {dict.translationPending}{" "}
      <Link href={href} hrefLang={hrefLang}>
        {dict.translationPendingLink}
      </Link>
    </p>
  );
}
