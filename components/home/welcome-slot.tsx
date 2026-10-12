import type { Dictionary } from "@/content/dictionary";
import type { Home } from "@/content/home";
import { site } from "@/content/site";
import { ExternalLink } from "@/components/layout/contact-links";
import { CopyEmail } from "@/components/layout/copy-email";

type WelcomeSlotProps = { home: Home; dict: Dictionary };

/**
 * The welcome: who Augusto is and what he does, in one quick read, with the
 * contact on the first screen. Ink on the paper, like every page's opening:
 * name and summary in ink, the contacts quieter. A <div>, not a <section>:
 * its heading is the page's h1.
 */
export function WelcomeSlot({ home, dict }: WelcomeSlotProps) {
  return (
    <div className="opener home-welcome">
      {/* From 1024 px the name breaks at its space, one word per line
          (min-content), and its size follows its column's width. */}
      <h1 className="text-hero font-semibold tracking-(--tracking-display) lg:w-min lg:text-hero-fit">
        {site.name}
      </h1>
      <p className="mt-(--spacing-group) max-w-measure font-serif text-lead">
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
