import { Visual } from "@/components/visual/visual";
import type { Locale } from "@/content/locales";
import { casesAnchor, type CaseId } from "@/content/routes";
import { getCases } from "@/lib/content/load";
import { isoDuration } from "@/lib/content/schemas";
import { casePath } from "@/lib/i18n/paths";
import { Link } from "@/lib/platform/link";
import { caseCovers } from "@/visuals/registry";

type CaseIndexProps = { lang: Locale; label: string };

// Prefixed so they never collide with other ids on the page.
const cardId = (id: CaseId, part: string) => `case-card-${id}-${part}`;

/**
 * Every case, in `order`, generated from the frontmatter on the server. No
 * visible heading: the section carries the anchor (casesAnchor) and is named
 * by aria-label, and each case title is an h2, right under the page's h1.
 * Each case is a row, not a card: its cover on top (the cover invites the
 * reading, so it never sits beside the text), then the title, the context
 * with the case's duration beside it, and the tags, at every width,
 * separated by air, without rules. On hover or focus its title is
 * underlined, like in "other cases"; the cover never moves (case-row and
 * case-row-title, globals.css).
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
          const { id, title, context, duration, tags } = frontmatter;
          return (
            <li key={id} className="mt-(--spacing-module) first:mt-0">
              {/* The whole row is the link. Its name is just the title;
                  the context and the tags are its description. */}
              <Link
                href={casePath(lang, id)}
                aria-labelledby={cardId(id, "title")}
                aria-describedby={["context", "tags"]
                  .map((part) => cardId(id, part))
                  .join(" ")}
                lang={contentLang !== lang ? contentLang : undefined}
                className="case-row flex flex-col"
              >
                {/* Decorative: the link is already named after the case. */}
                <Visual id={caseCovers[id]} decorative />
                <h2
                  id={cardId(id, "title")}
                  className="case-row-title text-heading font-semibold tracking-(--tracking-heading)"
                >
                  {title}
                </h2>
                {/* The duration beside the context, after a small gap and no
                    slash, in the muted ink: a secondary fact. Inside the
                    same paragraph, so the link's description reads both;
                    the text space keeps them apart when read aloud, and
                    ms-1 widens it to about 8 px. */}
                <p id={cardId(id, "context")} className="mt-2 text-small">
                  {context}{" "}
                  <time
                    dateTime={isoDuration(duration)}
                    className="case-row-muted ms-1"
                  >
                    {duration}
                  </time>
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
