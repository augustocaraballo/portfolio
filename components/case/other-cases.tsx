import type { Locale } from "@/content/locales";
import type { CaseId } from "@/content/routes";
import { getCases } from "@/lib/content/load";
import { casePath } from "@/lib/i18n/paths";
import { Link } from "@/lib/platform/link";

type OtherCasesProps = { lang: Locale; currentId: CaseId; label: string };

// The case body gets its heading ids from rehypeSectionIndex, which turns
// heading text into slugs. These ids start with "other-case", so they cannot
// collide with a heading of the case unless one were literally titled that way.
const headingId = "other-cases-heading";
const titleId = (id: CaseId) => `other-case-${id}-title`;
const contextId = (id: CaseId) => `other-case-${id}-context`;

/**
 * The other cases, in `order`, at the end of a case. Rendered on the server
 * at build time: the frontmatter is read from content/ and the browser only
 * gets the finished links.
 */
export async function OtherCases({ lang, currentId, label }: OtherCasesProps) {
  const others = (await getCases(lang)).filter(
    ({ frontmatter }) => frontmatter.id !== currentId,
  );

  return (
    <nav aria-labelledby={headingId} className="page-frame mt-24">
      <h2
        id={headingId}
        className="border-t border-border pt-6 text-sm font-semibold text-muted-foreground"
      >
        {label}
      </h2>
      <ul className="mt-2 max-w-[45.5rem]">
        {others.map(({ frontmatter: { id, title, context }, contentLang }) => (
          <li key={id}>
            {/* The whole block is the link, so all of it can be tapped. Its
                name is just the title; the context is its description. */}
            <Link
              className="group block border-b border-border py-4 no-underline"
              href={casePath(lang, id)}
              aria-labelledby={titleId(id)}
              aria-describedby={contextId(id)}
              lang={contentLang !== lang ? contentLang : undefined}
            >
              <span
                id={titleId(id)}
                className="block text-lg font-semibold underline-offset-[0.22em] group-hover:underline group-hover:decoration-mark"
              >
                {title}
              </span>
              <p
                id={contextId(id)}
                className="mt-1 text-sm text-muted-foreground"
              >
                {context}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
