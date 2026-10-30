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
const descriptionId = (id: CaseId) => `other-case-${id}-description`;

/**
 * The other cases, in `order`, at the end of a case. Rendered on the server
 * at build time: the frontmatter is read from content/ and the browser only
 * gets the finished links. Each is a case row (globals.css), like the home's.
 * The heading has no line above, like the case body's ##; the rows keep
 * their rules, and the footer's line below stays the structure line.
 */
export async function OtherCases({ lang, currentId, label }: OtherCasesProps) {
  const others = (await getCases(lang)).filter(
    ({ frontmatter }) => frontmatter.id !== currentId,
  );

  return (
    <nav
      aria-labelledby={headingId}
      className="content-inset page-frame mt-(--spacing-section) page-grid"
    >
      <h2
        id={headingId}
        className="text-heading font-semibold tracking-(--tracking-heading) lg:col-[read]"
      >
        {label}
      </h2>
      <ul className="mt-(--spacing-group) border-t border-rule lg:col-[read]">
        {others.map(
          ({ frontmatter: { id, title, context, duration }, contentLang }) => (
            <li key={id} className="border-b border-rule">
              {/* The whole block is the link, so all of it can be tapped. Its
                name is just the title; context and duration are its description,
                apart by a slash and colour. */}
              <Link
                className="case-row py-(--spacing-group)"
                href={casePath(lang, id)}
                aria-labelledby={titleId(id)}
                aria-describedby={descriptionId(id)}
                lang={contentLang !== lang ? contentLang : undefined}
              >
                <span
                  id={titleId(id)}
                  className="case-row-title block max-w-[28ch] text-title font-semibold tracking-(--tracking-heading)"
                >
                  {title}
                </span>
                <span
                  id={descriptionId(id)}
                  className="mt-(--spacing-inline) block text-small"
                >
                  {/* One text node with its space, so the description keeps it
                    (see the case page's opener). */}
                  {`${context} `}
                  <span className="case-row-muted">
                    {/* The slash only shows the split; read, the space is enough. */}
                    <span aria-hidden="true">/ </span>
                    {duration}
                  </span>
                </span>
              </Link>
            </li>
          ),
        )}
      </ul>
    </nav>
  );
}
