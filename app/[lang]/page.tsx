import type { Metadata } from "next";
import { CaseIndex } from "@/components/home/case-index";
import { TranslationNotice } from "@/components/layout/translation-notice";
import { getCases } from "@/lib/content/load";
import { WelcomeSlot } from "@/components/home/welcome-slot";
import { locales } from "@/content/locales";
import { site } from "@/content/site";
import { getDictionaryFor } from "@/lib/i18n/get-dictionary";
import { getHomeFor } from "@/lib/i18n/get-home";
import { homePaths } from "@/lib/i18n/paths";
import { getLocale } from "@/lib/platform/locale";
import { pageMetadata } from "@/lib/platform/metadata";
import homeOg from "@/visuals/assets/home/inicio-og.png";

// One Open Graph image for both languages: a name and a role that read the
// same in each. Its alt is the text it shows.
export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return pageMetadata({
    lang,
    description: getHomeFor(lang).description,
    paths: homePaths,
    translated: [...locales],
    image: { asset: homeOg, alt: `${site.name}, ${site.role}` },
  });
}

export default async function Home() {
  const lang = await getLocale();
  const dict = getDictionaryFor(lang);
  // The case index falls back to Spanish case by case; if any did, the page
  // says so like any other page whose text fell back.
  const fellBack = (await getCases(lang)).some(
    ({ contentLang }) => contentLang !== lang,
  );

  return (
    <>
      {fellBack && <TranslationNotice href="/es" hrefLang="es" dict={dict} />}
      {/* From 1024 px, two columns: the welcome, still at the left, and the
          cases, the only thing that scrolls. */}
      <div className="home-layout page-frame">
        <WelcomeSlot lang={lang} home={getHomeFor(lang)} dict={dict} />
        <CaseIndex lang={lang} label={dict.casesHeading} />
      </div>
    </>
  );
}
