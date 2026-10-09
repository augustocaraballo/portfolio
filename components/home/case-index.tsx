import { Visual } from "@/components/mdx/visual";
import type { Locale } from "@/content/locales";
import { casesAnchor, type CaseId } from "@/content/routes";
import { getCases } from "@/lib/content/load";
import { casePath } from "@/lib/i18n/paths";
import { Link } from "@/lib/platform/link";

type CaseIndexProps = { lang: Locale; heading: string };

// Prefixed so they never collide with other ids on the page.
const cardId = (id: CaseId, part: string) => `case-card-${id}-${part}`;

// The cover is the case's own "cN-portada" piece. Phase 4's registry
// (getVisual) replaces this convention.
const coverId = (id: CaseId) => `${id.replace("case-", "c")}-portada`;

/**
 * Every case, in `order`, generated from the frontmatter on the server. The
 * heading carries the anchor the header's "Work" links to, and names the
 * section.
 */
export async function CaseIndex({ lang, heading }: CaseIndexProps) {
  const cases = await getCases(lang);
  const anchor = casesAnchor[lang];

  return (
    <section aria-labelledby={anchor}>
      {/* tabIndex -1: focusable when the header link arrives here, but
          never a Tab stop. */}
      <h2 id={anchor} tabIndex={-1}>
        {heading}
      </h2>
      <ul>
        {cases.map(({ frontmatter, contentLang }) => {
          const { id, title, context, year, tags } = frontmatter;
          return (
            <li key={id}>
              {/* The whole card is the link. Its name is just the title;
                  context, year and tags are its description. */}
              <Link
                href={casePath(lang, id)}
                aria-labelledby={cardId(id, "title")}
                aria-describedby={["context", "year", "tags"]
                  .map((part) => cardId(id, part))
                  .join(" ")}
                lang={contentLang !== lang ? contentLang : undefined}
              >
                <Visual id={coverId(id)} />
                <h3 id={cardId(id, "title")}>{title}</h3>
                <p id={cardId(id, "context")}>{context}</p>
                <p id={cardId(id, "year")}>{year}</p>
                <ul id={cardId(id, "tags")}>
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
