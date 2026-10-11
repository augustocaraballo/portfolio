import type { Dictionary } from "@/content/dictionary";
import { site } from "@/content/site";
import { ExternalLink } from "./contact-links";
import { CopyEmail } from "./copy-email";

/**
 * The page's close: the last field, with the email (copied, not opened),
 * LinkedIn and the site's source as three equal links, centred in one row.
 * The top padding is never under 3.5rem: room for the email's confirmation
 * above it (42px box + 8px gap) without crossing the line over the field.
 */
export function SiteFooter({ dict }: { dict: Dictionary }) {
  return (
    <footer className="on-field-links rule-bleed field rule-bleed-top mt-auto">
      <div className="page-frame pt-[max(var(--spacing-field-inset),3.5rem)] pb-10 sm:pb-12">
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
