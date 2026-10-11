import type { Dictionary } from "@/content/dictionary";
import type { Home } from "@/content/home";
import { site } from "@/content/site";
import { ExternalLink } from "@/components/layout/contact-links";
import { CopyEmail } from "@/components/layout/copy-email";

type WelcomeSlotProps = { home: Home; dict: Dictionary };

/**
 * The welcome: who Augusto is and what he does, in one quick read, with the
 * contact on the first screen. Printed on the field, like every page's
 * opener. A <div>, not a <section>: its heading is the page's h1.
 */
export function WelcomeSlot({ home, dict }: WelcomeSlotProps) {
  return (
    <div className="on-field-links rule-bleed field-bleed field">
      <div className="opener page-frame page-grid">
        <h1 className="text-hero font-semibold tracking-(--tracking-display) lg:col-[margin-start/rail-end]">
          {site.name}
        </h1>
        {/* From 1024 px the role hangs in the margin column, level with the
            summary, like the year beside a case's title. */}
        <p className="mt-4 text-lead font-medium text-on-field-muted lg:col-[margin] lg:row-[2] lg:mt-(--spacing-group) lg:text-ui lg:leading-(--text-lead--line-height)">
          {site.role}
        </p>
        <div className="mt-(--spacing-group) max-w-measure font-serif text-lead sm:text-[1.5rem] sm:leading-[1.4] lg:col-[read] lg:row-[2]">
          {home.summary.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <ul className="mt-(--spacing-group) flex flex-wrap gap-x-6 gap-y-2 text-small lg:col-[read] lg:row-[3]">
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
    </div>
  );
}
