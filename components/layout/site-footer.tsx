import type { Dictionary } from "@/content/dictionary";
import type { Locale } from "@/content/locales";
import { site } from "@/content/site";
import { trackAttrs } from "@/lib/platform/analytics";
import { ExternalLink } from "./contact-links";
import { CopyEmail } from "./copy-email";

type SiteFooterProps = { lang: Locale; dict: Dictionary };

/**
 * The page's close: ink on the paper under a full-bleed line, like the
 * header's, with the email (copied, not opened), LinkedIn and the site's
 * source as three equal links, centred in one row, with a group's space
 * above and below. The email's confirmation goes beside the button, before
 * it, where it fits without crossing the line; on a phone, where it does
 * not, above it.
 */
export function SiteFooter({ lang, dict }: SiteFooterProps) {
  return (
    <footer className="rule-bleed rule-bleed-top mt-auto">
      <div className="page-frame py-(--spacing-group)">
        <ul className="flex flex-wrap justify-center gap-x-7 gap-y-2">
          <li>
            <CopyEmail
              lang={lang}
              email={site.email}
              label={dict.footerEmail}
              actionLabel={dict.footerEmailCopy}
              copiedLabel={dict.emailCopied}
              placement="beside-start"
            />
          </li>
          <li>
            <ExternalLink
              href={site.linkedin}
              notice={dict.newTabNotice}
              event={trackAttrs("contact_linkedin", { lang })}
            >
              {dict.footerLinkedin}
            </ExternalLink>
          </li>
          <li>
            <ExternalLink href={site.source} notice={dict.newTabNotice}>
              {dict.footerSource}
            </ExternalLink>
          </li>
        </ul>
      </div>
    </footer>
  );
}
