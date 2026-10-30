import { Visual } from "@/components/visual/visual";
import type { Locale } from "@/content/locales";
import { casesAnchor, type CaseId } from "@/content/routes";
import { getCases } from "@/lib/content/load";
import { casePath } from "@/lib/i18n/paths";
import { Link } from "@/lib/platform/link";
import { caseCovers } from "@/visuals/registry";

type CaseIndexProps = { lang: Locale; label: string };

// Prefixed so they never collide with other ids on the page.
const cardId = (id: CaseId, part: string) => `case-card-${id}-${part}`;

/**
 * Every case, in `order`, generated from the frontmatter on the server. No
 * visible heading: the section carries the anchor (casesAnchor) and is named
 * by aria-label, and each case's outcome is an h2, right under the page's
 * h1. Each case is a row, not a card: its cover on top (the cover invites
 * the reading, so it never sits beside the text), then the case's title,
 * small, so the same case is recognised inside; the outcome, the first
 * thing read, at --text-heading-sm, so the next case's cover shows; and the context with its duration
 * and the tags, at every width, separated by air, without rules. On hover
 * or focus its cover's image scales a little inside its box and its
 * outcome is underlined, as in "other cases" (case-row and case-row-title,
 * globals.css).
 */
export async function CaseIndex({ lang, label }: CaseIndexProps) {
  const cases = await getCases(lang);
  const anchor = casesAnchor[lang];

  return (
    <section
      id={anchor}
      aria-label={label}
      className="home-cases mt-(--spacing-module) sm:mt-(--spacing-section) lg:mt-0 lg:pt-(--spacing-group)"
    >
      <ul>
        {cases.map(({ frontmatter, contentLang }) => {
          const { id, title, outcome, context, duration, tags } = frontmatter;
          return (
            <li key={id} className="mt-(--spacing-module) first:mt-0">
              {/* The whole row is the link. Its name is just the outcome;
                  the title, the context with its duration, and the tags
                  are its description. */}
              <Link
                href={casePath(lang, id)}
                aria-labelledby={cardId(id, "outcome")}
                aria-describedby={["title", "context", "tags"]
                  .map((part) => cardId(id, part))
                  .join(" ")}
                lang={contentLang !== lang ? contentLang : undefined}
                className="case-row flex flex-col"
              >
                {/* Decorative: the link is already named after its outcome. */}
                <Visual id={caseCovers[id]} decorative />
                {/* A sentence, so the reading voice, not mono: small and
                    quiet, so the outcome reads first. */}
                <p
                  id={cardId(id, "title")}
                  className="case-row-muted text-small"
                >
                  {title}
                </p>
                <h2
                  id={cardId(id, "outcome")}
                  className="case-row-title mt-2 text-heading-sm font-semibold"
                >
                  {outcome}
                </h2>
                {/* Context and duration in one line; only colour sets them apart. */}
                <p id={cardId(id, "context")} className="mt-2 text-small">
                  {/* One text node with its space, so the description keeps it
                      (see the case page's opener). */}
                  {`${context} `}
                  <span className="case-row-muted">{duration}</span>
                </p>
                <ul
                  id={cardId(id, "tags")}
                  className="case-row-muted tag-list mt-(--spacing-inline) flex flex-wrap gap-x-(--spacing-group) gap-y-(--spacing) meta"
                >
                  {tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
