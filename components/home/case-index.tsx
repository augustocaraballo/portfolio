import { Visual } from "@/components/visual/visual";
import type { Locale } from "@/content/locales";
import { casesAnchor, type CaseId } from "@/content/routes";
import { getCases } from "@/lib/content/load";
import { casePath } from "@/lib/i18n/paths";
import { Link } from "@/lib/platform/link";
import { caseCovers } from "@/visuals/registry";

type CaseIndexProps = { lang: Locale; heading: string };

// Prefixed so they never collide with other ids on the page.
const cardId = (id: CaseId, part: string) => `case-card-${id}-${part}`;

/**
 * Every case, in `order`, generated from the frontmatter on the server. The
 * heading carries the anchor the header's "Work" links to, and names the
 * section. Each case is a row on the page's grid, not a card: year in the
 * margin, title and context on the reading column, cover on the right. On
 * hover or focus its colour field prints under it (case-row, globals.css).
 */
export async function CaseIndex({ lang, heading }: CaseIndexProps) {
  const cases = await getCases(lang);
  const anchor = casesAnchor[lang];

  return (
    <section
      aria-labelledby={anchor}
      className="page-frame mt-(--spacing-block) page-grid sm:mt-(--spacing-section)"
    >
      {/* tabIndex -1: focusable when the header link arrives here, but
          never a Tab stop. */}
      <h2
        id={anchor}
        tabIndex={-1}
        className="border-t border-line pt-4 text-heading font-semibold tracking-(--tracking-heading) lg:col-[margin-start/rail-end] lg:pl-[calc(var(--container-margin)+var(--spacing-column))]"
      >
        {heading}
      </h2>
      <ul className="mt-6 border-t border-rule lg:col-[margin-start/rail-end] lg:grid lg:grid-cols-subgrid">
        {cases.map(({ frontmatter, contentLang }) => {
          const { id, title, context, year, tags } = frontmatter;
          return (
            <li
              key={id}
              className="border-b border-rule lg:col-span-full lg:grid lg:grid-cols-subgrid"
            >
              {/* The whole row is the link. Its name is just the title;
                  context, year and tags are its description. */}
              <Link
                href={casePath(lang, id)}
                aria-labelledby={cardId(id, "title")}
                aria-describedby={["context", "year", "tags"]
                  .map((part) => cardId(id, part))
                  .join(" ")}
                lang={contentLang !== lang ? contentLang : undefined}
                className="case-row flex flex-col py-6 sm:py-8 lg:col-span-full lg:grid lg:grid-cols-subgrid lg:grid-rows-[auto_auto_1fr]"
              >
                {/* Decorative: the link is already named after the case.
                    Below the text on a phone, at the right from 1024 px. */}
                <Visual id={caseCovers[id]} decorative />
                <h3
                  id={cardId(id, "title")}
                  className="order-2 max-w-[24ch] text-title font-semibold tracking-(--tracking-heading) lg:order-none lg:col-[read] lg:row-[1]"
                >
                  {title}
                </h3>
                <p
                  id={cardId(id, "context")}
                  className="case-row-muted order-3 mt-2 text-small lg:order-none lg:col-[read] lg:row-[2]"
                >
                  {context}
                </p>
                <p
                  id={cardId(id, "year")}
                  className="case-row-muted order-1 mb-2 meta lg:order-none lg:col-[margin] lg:row-[1] lg:mb-0 lg:pt-[0.45em]"
                >
                  {year}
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
