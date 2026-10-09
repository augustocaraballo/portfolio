import type { Dictionary } from "@/content/dictionary";
import { site } from "@/content/site";
import { EmailLink, ExternalLink } from "./contact-links";

export function SiteFooter({ dict }: { dict: Dictionary }) {
  return (
    <footer>
      <ul>
        <li>
          <EmailLink email={site.email} />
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
    </footer>
  );
}
