import type { Metadata } from "next";
import { TranslationNotice } from "@/components/layout/translation-notice";
import { mdxComponents } from "@/components/mdx";
import { layoutTokens, sizes } from "@/components/visual/sizes";
import { Visual, type VisualProps } from "@/components/visual/visual";
import { getAbout, translatedLocales } from "@/lib/content/load";
import { getDictionaryFor } from "@/lib/i18n/get-dictionary";
import { aboutPath, aboutPaths } from "@/lib/i18n/paths";
import { getLocale } from "@/lib/platform/locale";
import { pageMetadata } from "@/lib/platform/metadata";

// The About has no description or Open Graph image on
// purpose (docs/ARCHITECTURE.md, section 9).
export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  const { frontmatter } = await getAbout(lang);
  return pageMetadata({
    lang,
    title: frontmatter.title,
    paths: aboutPaths,
    translated: await translatedLocales("about"),
  });
}

// The About's pieces sit in pairs (DESIGN.md): each one is drawn at most
// half the body wide from 640 px, and the image it loads is sized to that.
// The portrait sits beside the title and the first paragraph, 90 % of three
// tenths of the body, and only from 1024 px: below, it is hidden and not
// even downloaded.
const aboutComponents = {
  ...mdxComponents,
  Visual: (props: VisualProps) =>
    props.id === "about-retrato" ? (
      <Visual
        {...props}
        sizes={sizes.aboutPortrait}
        media={`(min-width: ${layoutTokens["--breakpoint-lg"]})`}
      />
    ) : (
      <Visual {...props} sizes={sizes.aboutPair} />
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
        {/* The h1 is the page's name ("Sobre mí" / "About"), for screen
            readers and search engines only: the visible opening is the first
            paragraph, which starts with the greeting. It stays first in the
            body, so globals.css can still find the portrait and the first
            paragraph after it. */}
        <div className="page-frame">
          <div className="about-body">
            <h1 className="sr-only">{frontmatter.title}</h1>
            <Content components={aboutComponents} />
          </div>
        </div>
      </div>
    </>
  );
}
