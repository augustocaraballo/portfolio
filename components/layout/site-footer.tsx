import type { Dictionary } from "@/content/dictionary";
import { site } from "@/content/site";
import { EmailLink, ExternalLink } from "./contact-links";

/**
 * The page's close: the last field, with the email as the main way to reach
 * Augusto and LinkedIn and the site's source beside it.
 */
export function SiteFooter({ dict }: { dict: Dictionary }) {
  return (
    <footer className="on-field-links rule-bleed field field-bleed rule-bleed-top field-end mt-auto">
      <div className="page-frame pt-[calc(var(--spacing-field)+var(--field-shift-y))] pb-10 sm:pb-12">
        <ul className="flex flex-col gap-y-5 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-10">
          <li className="text-lead font-medium sm:text-heading">
            <EmailLink email={site.email} />
          </li>
          <li>
            <ul className="flex flex-wrap gap-x-7 gap-y-2">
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
          </li>
        </ul>
      </div>
    </footer>
  );
}
