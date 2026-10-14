import type { Dictionary } from "@/content/dictionary";
import type { Home } from "@/content/home";
import { site } from "@/content/site";
import { ExternalLink } from "@/components/layout/contact-links";
import { CopyEmail } from "@/components/layout/copy-email";

type WelcomeSlotProps = { home: Home; dict: Dictionary };

/**
 * The welcome: a greeting, who Augusto is and what he does, in one quick
 * read, with the contact on the first screen. Ink on the paper, like every
 * page's opening: title and summary in ink, the label and contacts quieter. A <div>, not a <section>:
 * its heading is the page's h1.
 */
export function WelcomeSlot({ home, dict }: WelcomeSlotProps) {
  return (
    <div className="opener home-welcome">
      {/* The label in the technical voice, like a case's part labels. */}
      <p className="meta text-ink-muted">{home.eyebrow}</p>
      {/* A case's title size; balanced, so it breaks into two even lines. */}
      <h1 className="opener-title mt-(--spacing-inline) text-balance">
        {home.title}
      </h1>
      <p className="mt-(--spacing-group) max-w-measure text-lead lg:max-w-welcome">
        {home.summary}
      </p>
      <ul className="mt-(--spacing-group) flex flex-wrap gap-x-(--spacing-group) gap-y-2 text-small text-ink-muted">
        <li>
          <CopyEmail
            email={site.email}
            label={dict.emailLabel}
            actionLabel={dict.emailCopyLabel}
            copiedLabel={dict.emailCopied}
          />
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
