import type { Dictionary } from "@/content/dictionary";
import type { Home } from "@/content/home";
import { site } from "@/content/site";
import { EmailLink, ExternalLink } from "@/components/layout/contact-links";

type WelcomeSlotProps = { home: Home; dict: Dictionary };

/**
 * The welcome: who Augusto is and what he does, in one quick read, with the
 * contact on the first screen. Its own component, not a <Visual>: it holds
 * real text and links. A <div>, not a <section>: its heading is the page's h1.
 */
export function WelcomeSlot({ home, dict }: WelcomeSlotProps) {
  return (
    <div>
      <h1>{site.name}</h1>
      <p>{site.role}</p>
      {home.summary.map((line) => (
        <p key={line}>{line}</p>
      ))}
      <ul>
        <li>
          <EmailLink email={site.email} />
        </li>
        <li>
          <ExternalLink href={site.linkedin} notice={dict.newTabNotice}>
            {dict.footerLinkedin}
          </ExternalLink>
        </li>
      </ul>
    </div>
  );
}
