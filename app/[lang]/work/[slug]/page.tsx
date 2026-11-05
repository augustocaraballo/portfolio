import type { Metadata } from "next";
import { CaseCover } from "@/components/case/case-cover";
import { OtherCases } from "@/components/case/other-cases";
import { SectionIndex } from "@/components/case/section-index";
import { TranslationNotice } from "@/components/layout/translation-notice";
import { mdxComponents } from "@/components/mdx";
import { hasLocale } from "@/content/locales";
import { caseIds, routes } from "@/content/routes";
import { getCase } from "@/lib/content/load";
import { isoDuration } from "@/lib/content/schemas";
import { getDictionaryFor } from "@/lib/i18n/get-dictionary";
import { caseIdFor, casePath } from "@/lib/i18n/paths";
import { notFound } from "@/lib/platform/navigation";
import { caseCovers } from "@/visuals/registry";

// One page per case and locale; the layout already generates each locale.
export function generateStaticParams({
  params: { lang },
}: {
  params: { lang: string };
}) {
  if (!hasLocale(lang)) return [];
  return caseIds.map((id) => ({ slug: routes.cases[id][lang] }));
}

export const dynamicParams = false;

async function resolveCase(params: PageProps<"/[lang]/work/[slug]">["params"]) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const id = caseIdFor(lang, slug);
  if (!id) notFound();
  return { lang, id, page: await getCase(lang, id) };
}

// Only the title for now; alternates, canonical and Open Graph arrive in
// phase 6 (docs/ARCHITECTURE.md, section 9).
export async function generateMetadata({
  params,
}: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  const { page } = await resolveCase(params);
  return { title: page.frontmatter.title };
}

export default async function CasePage({
  params,
}: PageProps<"/[lang]/work/[slug]">) {
  const { lang, id, page } = await resolveCase(params);
  const { frontmatter, Content, sections, contentLang } = page;
  const dict = getDictionaryFor(lang);
  const fellBack = contentLang !== lang;
  // The facts' last row takes its value from the frontmatter, so the MDX
  // names the row ("Duración") and the page fills it, with its ISO duration.
  const { duration } = frontmatter;
  const components = {
    ...mdxComponents,
    CaseDuration: () => (
      <time dateTime={isoDuration(duration)}>{duration}</time>
    ),
  };

  return (
    <>
      {fellBack && (
        <TranslationNotice
          href={casePath(contentLang, id)}
          hrefLang={contentLang}
          dict={dict}
        />
      )}
      {/* A body that fell back keeps its own language, for screen readers. */}
      <article lang={fellBack ? contentLang : undefined}>
        {/* The cover is the grid's first row, a box from the title's left
            edge to the index's right edge in the file's own ratio. Below it,
            one block on the paper, in the same grid as the body and the
            index: title with its context, then the facts (the MDX's first
            table), which end with the duration; the tags stay on the home's
            index. */}
        <div className="case-layout page-frame page-grid">
          <CaseCover id={caseCovers[id]} alt={frontmatter.coverAlt} />
          <header className="case-opening">
            <h1 className="opener-title">{frontmatter.title}</h1>
            <p className="opener-context">{frontmatter.context}</p>
          </header>
          <SectionIndex sections={sections} label={dict.sectionIndexLabel} />
          <div className="case-body">
            <Content components={components} />
            {/* Tells the section index the page has reached its end. */}
            <div data-section-end />
          </div>
        </div>
      </article>
      <OtherCases lang={lang} currentId={id} label={dict.otherCases} />
    </>
  );
}
