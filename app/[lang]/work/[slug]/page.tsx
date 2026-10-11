import type { Metadata } from "next";
import { CaseCover } from "@/components/case/case-cover";
import { OtherCases } from "@/components/case/other-cases";
import { SectionIndex } from "@/components/case/section-index";
import { TranslationNotice } from "@/components/layout/translation-notice";
import { mdxComponents } from "@/components/mdx";
import { hasLocale } from "@/content/locales";
import { caseIds, routes } from "@/content/routes";
import { getCase } from "@/lib/content/load";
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
        {/* One block on the paper, in the same grid as the body and the
            index: cover, title with its context and year, then the facts
            (the MDX's first table). The cover sits outside the <header> so
            the rail can start on the title's row. The year follows the
            context, quieter only by colour; the tags stay on the home's
            index. The h1 carries the first section's id: the index's
            first link (the summary) leads here. */}
        <div className="case-layout page-frame page-grid">
          <CaseCover id={caseCovers[id]} alt={frontmatter.coverAlt} />
          <header className="case-opening">
            <h1 id={sections[0]?.id} className="opener-title">
              {frontmatter.title}
            </h1>
            <p className="opener-context">
              {/* One text node with its space: React would separate two with a
                  comment, and Chrome then drops the space when it reads it. */}
              {`${frontmatter.context} `}
              <time
                dateTime={String(frontmatter.year)}
                className="text-ink-muted"
              >
                {frontmatter.year}
              </time>
            </p>
          </header>
          <SectionIndex sections={sections} label={dict.sectionIndexLabel} />
          <div className="case-body">
            <Content components={mdxComponents} />
            {/* Tells the section index the page has reached its end. */}
            <div data-section-end />
          </div>
        </div>
      </article>
      <OtherCases lang={lang} currentId={id} label={dict.otherCases} />
    </>
  );
}
