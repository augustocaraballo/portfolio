import type { Dictionary } from "@/content/dictionary";
import { site } from "@/content/site";
import { ExternalLink } from "./contact-links";
import { CopyEmail } from "./copy-email";

/**
 * The page's close: ink on the paper under a full-bleed line, like the
 * header's, with the email (copied, not opened), LinkedIn and the site's
 * source as three equal links, centred in one row, with a group's space
 * above and below. The email's confirmation goes beside the button, before
 * it, where it fits without crossing the line; on a phone, where it does
 * not, above it.
 */
export function SiteFooter({ dict }: { dict: Dictionary }) {
  return (
    <footer className="rule-bleed rule-bleed-top mt-auto">
      <div className="page-frame py-(--spacing-group)">
        <ul className="flex flex-wrap justify-center gap-x-7 gap-y-2">
          <li>
            <CopyEmail
              email={site.email}
              label={dict.footerEmail}
              actionLabel={dict.footerEmailCopy}
              copiedLabel={dict.emailCopied}
              placement="beside-start"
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
