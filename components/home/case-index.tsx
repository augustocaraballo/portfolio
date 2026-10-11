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
 * by aria-label, and each case title is an h2, right under the page's h1.
 * Each case is a row on the page's grid, not a card: year in the margin,
 * title and context on the reading column, cover on the right. On hover or
 * focus its colour field prints under it (case-row, globals.css).
 */
export async function CaseIndex({ lang, label }: CaseIndexProps) {
  const cases = await getCases(lang);
  const anchor = casesAnchor[lang];

  return (
    <section
      id={anchor}
      aria-label={label}
      className="page-frame mt-(--spacing-module) page-grid sm:mt-(--spacing-section)"
    >
      <ul className="border-t border-rule lg:col-[margin-start/rail-end] lg:grid lg:grid-cols-subgrid">
        {cases.map(({ frontmatter, contentLang }) => {
          const { id, title, context, year, tags } = frontmatter;
          return (
            <li
              key={id}
              className="border-b border-rule lg:col-span-full lg:grid lg:grid-cols-subgrid"
            >
              {/* The whole row is the link. Its name is just the title;
                  context with its year, and the tags, are its description. */}
              <Link
                href={casePath(lang, id)}
                aria-labelledby={cardId(id, "title")}
                aria-describedby={["context", "tags"]
                  .map((part) => cardId(id, part))
                  .join(" ")}
                lang={contentLang !== lang ? contentLang : undefined}
                className="case-row flex flex-col py-6 sm:py-8 lg:col-span-full lg:grid lg:grid-cols-subgrid lg:grid-rows-[auto_auto_1fr]"
              >
                {/* Decorative: the link is already named after the case.
                    Below the text on a phone, at the right from 1024 px. */}
                <Visual id={caseCovers[id]} decorative />
                <h2
                  id={cardId(id, "title")}
                  className="order-2 max-w-[24ch] text-title font-semibold tracking-(--tracking-heading) lg:order-none lg:col-[read] lg:row-[1]"
                >
                  {title}
                </h2>
                {/* Context and year in one line; only colour sets them apart. */}
                <p
                  id={cardId(id, "context")}
                  className="order-3 mt-2 text-small lg:order-none lg:col-[read] lg:row-[2]"
                >
                  {/* One text node with its space, so the description keeps it
                      (see the case page's opener). */}
                  {`${context} `}
                  <span className="case-row-muted">{year}</span>
                </p>
                <ul
                  id={cardId(id, "tags")}
                  className="case-row-muted tag-list order-4 mt-3 flex flex-wrap gap-x-(--spacing-group) gap-y-0.5 meta lg:order-none lg:col-[read] lg:row-[3] lg:mb-0"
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
