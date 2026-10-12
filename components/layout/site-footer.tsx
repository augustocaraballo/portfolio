import type { Dictionary } from "@/content/dictionary";
import { site } from "@/content/site";
import { ExternalLink } from "./contact-links";
import { CopyEmail } from "./copy-email";

/**
 * The page's close: ink on the paper under a full-bleed line, like the
 * header's, with the email (copied, not opened), LinkedIn and the site's
 * source as three equal links, centred in one row. A section's space above
 * them leaves room for the email's confirmation (42px box + 8px gap)
 * without crossing the line; a module below.
 */
export function SiteFooter({ dict }: { dict: Dictionary }) {
  return (
    <footer className="rule-bleed rule-bleed-top mt-auto">
      <div className="page-frame pt-(--spacing-section) pb-(--spacing-module)">
        <ul className="flex flex-wrap justify-center gap-x-7 gap-y-2">
          <li>
            <CopyEmail
              email={site.email}
              label={dict.emailLabel}
              actionLabel={dict.emailCopyLabel}
              copiedLabel={dict.emailCopied}
              placement="above-center"
            />
          </li>
          <li>
            <ExternalLink href={site.linkedin} notice={dict.newTabNotice}>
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
