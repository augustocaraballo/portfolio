import type { Metadata } from "next";
import { CaseCover } from "@/components/case/case-cover";
import { OtherCases } from "@/components/case/other-cases";
import { SectionIndex } from "@/components/case/section-index";
import { TranslationNotice } from "@/components/layout/translation-notice";
import { mdxComponents } from "@/components/mdx";
import { hasLocale } from "@/content/locales";
import { caseIds, routes } from "@/content/routes";
import { getCase, translatedLocales } from "@/lib/content/load";
import { isoDuration } from "@/lib/content/schemas";
import { getDictionaryFor } from "@/lib/i18n/get-dictionary";
import { caseIdFor, casePath, casePaths } from "@/lib/i18n/paths";
import { pageMetadata } from "@/lib/platform/metadata";
import { notFound } from "@/lib/platform/navigation";
import { resolveLocalized } from "@/visuals/localized";
import { caseCovers, getCover } from "@/visuals/registry";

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

// The Open Graph image is the cover's adaptation, or its still without one
// (docs/ARCHITECTURE.md, section 9).
export async function generateMetadata({
  params,
}: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  const { lang, id, page } = await resolveCase(params);
  const { title, description, coverAlt } = page.frontmatter;
  const cover = getCover(caseCovers[id]);
  return pageMetadata({
    lang,
    title,
    description,
    paths: casePaths(id),
    translated: await translatedLocales(id),
    image: cover.source && {
      asset: resolveLocalized(cover.og ?? cover.still, lang),
      alt: coverAlt,
    },
  });
}

export default async function CasePage({
  params,
}: PageProps<"/[lang]/work/[slug]">) {
  const { lang, id, page } = await resolveCase(params);
  const { frontmatter, Content, sections, contentLang } = page;
  const dict = getDictionaryFor(lang);
  const fellBack = contentLang !== lang;
  const { duration } = frontmatter;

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
            index: title with its context and duration, then the facts (the
            MDX's first table); the tags stay on the home's index. */}
        <div className="case-layout page-frame page-grid">
          <CaseCover id={caseCovers[id]} alt={frontmatter.coverAlt} />
          <header className="case-opening">
            <h1 className="opener-title">{frontmatter.title}</h1>
            {/* As on the home's index: the duration beside the context,
                muted, a text space and 4 px apart, with no slash. */}
            <p className="opener-context">
              {frontmatter.context}{" "}
              <time
                dateTime={isoDuration(duration)}
                className="ms-1 text-(--color-ink-muted)"
              >
                {duration}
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
