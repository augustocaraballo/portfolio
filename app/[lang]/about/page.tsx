import type { Metadata } from "next";
import { TranslationNotice } from "@/components/layout/translation-notice";
import { mdxComponents } from "@/components/mdx";
import { sizes } from "@/components/visual/sizes";
import { Visual, type VisualProps } from "@/components/visual/visual";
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

// The About's pieces sit in pairs (DESIGN.md): each one is drawn at most
// half the body wide from 640 px, and the image it loads is sized to that.
// The portrait sits beside the first paragraph, four tenths of the body.
const aboutComponents = {
  ...mdxComponents,
  Visual: (props: VisualProps) => (
    <Visual
      {...props}
      sizes={
        props.id === "about-retrato" ? sizes.aboutPortrait : sizes.aboutPair
      }
    />
  ),
};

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
        <div className="opener content-inset page-frame page-grid">
          <h1 className="opener-title">{frontmatter.title}</h1>
        </div>
        <div className="page-frame">
          <div className="about-body">
            <Content components={aboutComponents} />
          </div>
        </div>
      </div>
    </>
  );
}
