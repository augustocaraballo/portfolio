import type { ReactNode } from "react";
import type { Dictionary } from "@/content/dictionary";
import { site } from "@/content/site";

type ExternalLinkProps = { href: string; notice: string; children: ReactNode };

/** Opens in a new tab and says so to screen readers. */
function ExternalLink({ href, notice, children }: ExternalLinkProps) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> {notice}</span>
    </a>
  );
}

export function SiteFooter({ dict }: { dict: Dictionary }) {
  return (
    <footer>
      <ul>
        <li>
          <a href={`mailto:${site.email}`}>{site.email}</a>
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
