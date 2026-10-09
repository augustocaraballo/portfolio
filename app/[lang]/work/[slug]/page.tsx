import type { Metadata } from "next";
import { OtherCases } from "@/components/case/other-cases";
import { SectionIndex } from "@/components/case/section-index";
import { mdxComponents } from "@/components/mdx";
import { hasLocale } from "@/content/locales";
import { caseIds, routes } from "@/content/routes";
import { getCase } from "@/lib/content/load";
import { getDictionaryFor } from "@/lib/i18n/get-dictionary";
import { caseIdFor, casePath } from "@/lib/i18n/paths";
import { Link } from "@/lib/platform/link";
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
        <p>
          {dict.translationPending}{" "}
          <Link href={casePath(contentLang, id)} hrefLang={contentLang}>
            {dict.translationPendingLink}
          </Link>
        </p>
      )}
      {/* A body that fell back keeps its own language, for screen readers. */}
      <article lang={fellBack ? contentLang : undefined}>
        <header>
          <h1>{frontmatter.title}</h1>
          <p>{frontmatter.context}</p>
          <p>{frontmatter.year}</p>
          <ul>
            {frontmatter.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </header>
        <SectionIndex sections={sections} label={dict.sectionIndexLabel} />
        <Content components={mdxComponents} />
        {/* Tells the section index the page has reached its end. */}
        <div data-section-end />
      </article>
      <OtherCases lang={lang} currentId={id} label={dict.otherCases} />
    </>
  );
}
