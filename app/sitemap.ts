import type { MetadataRoute } from "next";
import { locales } from "@/content/locales";
import { caseIds } from "@/content/routes";
import { translatedLocales } from "@/lib/content/load";
import { aboutPaths, casePaths, homePaths } from "@/lib/i18n/paths";
import { languageAlternates } from "@/lib/platform/metadata";
import { siteUrl } from "@/lib/site-env";

/** Every page from content/routes.ts, without the ones that fall back. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();
  const pages = [
    { paths: homePaths, translated: [...locales] },
    { paths: aboutPaths, translated: await translatedLocales("about") },
    ...(await Promise.all(
      caseIds.map(async (id) => ({
        paths: casePaths(id),
        translated: await translatedLocales(id),
      })),
    )),
  ];
  return pages.flatMap(({ paths, translated }) =>
    translated.map((lang) => ({
      url: `${base}${paths[lang]}`,
      alternates: { languages: languageAlternates(paths, translated, base) },
    })),
  );
}
