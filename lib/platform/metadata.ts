import type { Metadata } from "next";
import { fallbackLocale, locales, type Locale } from "@/content/locales";
import { site } from "@/content/site";
import type { ImageAsset } from "@/visuals/types";

type PageMetadata = {
  lang: Locale;
  /** Without one, the page is titled with the site's name alone. */
  title?: string;
  description?: string;
  /** The page's path in each language. */
  paths: Record<Locale, string>;
  /** The languages with a text of their own; the rest fall back to Spanish. */
  translated: Locale[];
  /** The file itself, never next/image's copy: the apps want PNG or JPG. */
  image?: { asset: ImageAsset; alt?: string };
};

const openGraphLocale: Record<Locale, string> = { es: "es_CO", en: "en_US" };

/**
 * hreflang for a page: each language with its own text, and x-default for
 * everyone else. Paths, or full addresses with a base (the sitemap needs them).
 */
export function languageAlternates(
  paths: Record<Locale, string>,
  translated: Locale[],
  base = "",
): Record<string, string> {
  return {
    ...Object.fromEntries(
      locales
        .filter((lang) => translated.includes(lang))
        .map((lang) => [lang, `${base}${paths[lang]}`]),
    ),
    "x-default": `${base}${paths[fallbackLocale]}`,
  };
}

/** Title, canonical, hreflang and Open Graph of a page. */
export function pageMetadata({
  lang,
  title,
  description,
  paths,
  translated,
  image,
}: PageMetadata): Metadata {
  // A page whose body fell back is a copy: the Spanish one is the original.
  const canonical = paths[translated.includes(lang) ? lang : fallbackLocale];
  return {
    title: title ?? { absolute: site.name },
    description,
    alternates: {
      canonical,
      languages: languageAlternates(paths, translated),
    },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: title ?? site.name,
      description,
      url: canonical,
      locale: openGraphLocale[lang],
      images: image && [
        {
          url: image.asset.src,
          width: image.asset.width,
          height: image.asset.height,
          alt: image.alt,
        },
      ],
    },
  };
}
