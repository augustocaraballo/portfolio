import type { Metadata } from "next";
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
        {/* The colour field: flat, edge to edge, the only colour that owns a
            region. Everything below is line on paper. */}
        <header className="bg-field text-field-foreground">
          <div className="page-frame py-12 sm:py-16">
            <h1 className="max-w-[22ch] text-[clamp(2rem,1.35rem+2.6vw,3.5rem)] leading-[1.06] font-semibold tracking-[-0.015em] text-balance">
              {frontmatter.title}
            </h1>
            <p className="mt-5 max-w-[60ch] text-lg">{frontmatter.context}</p>
            <div className="mt-2 flex flex-wrap items-baseline gap-x-6 gap-y-1 text-sm text-field-muted">
              <p>{frontmatter.year}</p>
              <ul className="flex flex-wrap gap-x-4 gap-y-1">
                {frontmatter.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>
          </div>
        </header>
        <div className="case-layout page-frame">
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
