import type { Dictionary } from "@/content/dictionary";
import type { Home } from "@/content/home";
import type { Locale } from "@/content/locales";
import { site } from "@/content/site";
import { ExternalLink } from "@/components/layout/contact-links";
import { CopyEmail } from "@/components/layout/copy-email";
import { trackAttrs } from "@/lib/platform/analytics";

type WelcomeSlotProps = { lang: Locale; home: Home; dict: Dictionary };

/**
 * The welcome: a greeting, who Augusto is and what he does, in one quick
 * read, with the contact on the first screen. Ink on the paper, like every
 * page's opening: title and summary in ink, the label and contacts quieter. A <div>, not a <section>:
 * its heading is the page's h1.
 */
export function WelcomeSlot({ lang, home, dict }: WelcomeSlotProps) {
  return (
    <div className="opener home-welcome">
      {/* A sentence, not a label: the reading voice, not mono. */}
      <p className="text-small text-ink-muted">{home.eyebrow}</p>
      {/* One h1, read as one. A case's title size: the name in regular,
          from 1024 px always broken before the surname (.welcome-name); the
          role in semibold, on its own line and never broken. */}
      <h1 className="opener-title mt-(--spacing-inline)">
        <span className="welcome-name font-regular">{home.title.name}</span>{" "}
        <span className="block whitespace-nowrap">{home.title.role}</span>
      </h1>
      <p className="mt-(--spacing-group) max-w-measure text-lead lg:max-w-welcome">
        {home.summary}
      </p>
      <ul className="mt-(--spacing-group) flex flex-wrap gap-x-(--spacing-group) gap-y-2 text-small text-ink-muted">
        <li>
          <CopyEmail
            lang={lang}
            email={site.email}
            label={dict.emailLabel}
            actionLabel={dict.emailCopyLabel}
            copiedLabel={dict.emailCopied}
          />
        </li>
        <li>
          <ExternalLink
            href={site.linkedin}
            notice={dict.newTabNotice}
            event={trackAttrs("contact_linkedin", { lang })}
          >
            {dict.footerLinkedin}
          </ExternalLink>
        </li>
      </ul>
    </div>
  );
}
