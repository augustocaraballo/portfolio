import type { Metadata } from "next";
import { TranslationNotice } from "@/components/layout/translation-notice";
import { mdxComponents } from "@/components/mdx";
import { getAbout } from "@/lib/content/load";
import { getDictionaryFor } from "@/lib/i18n/get-dictionary";
import { aboutPath } from "@/lib/i18n/paths";
import { getLocale } from "@/lib/platform/locale";

// Only the title: the About has no description or Open Graph image on
// purpose (docs/ARCHITECTURE.md, section 9).
export async function generateMetadata(): Promise<Metadata> {
  const { frontmatter } = await getAbout(await getLocale());
  return { title: frontmatter.title };
}

export default async function AboutPage() {
  const lang = await getLocale();
  const { frontmatter, Content, contentLang } = await getAbout(lang);
  const dict = getDictionaryFor(lang);
  const fellBack = contentLang !== lang;

  return (
    <>
      {fellBack && (
        <TranslationNotice
          href={aboutPath(contentLang)}
          hrefLang={contentLang}
          dict={dict}
        />
      )}
      {/* Not an <article>: the About is the page itself, not one piece among
          others. The wrapper carries the body's language when it fell back. */}
      <div lang={fellBack ? contentLang : undefined}>
        <div className="rule-bleed field-bleed field">
          <div className="opener page-frame page-grid">
            <h1 className="opener-title">{frontmatter.title}</h1>
          </div>
        </div>
        <div className="page-frame">
          <div className="about-body">
            <Content components={mdxComponents} />
          </div>
        </div>
      </div>
    </>
  );
}
