import type { Metadata } from "next";
import { CaseIndex } from "@/components/home/case-index";
import { TranslationNotice } from "@/components/layout/translation-notice";
import { getCases } from "@/lib/content/load";
import { WelcomeSlot } from "@/components/home/welcome-slot";
import { site } from "@/content/site";
import { getDictionaryFor } from "@/lib/i18n/get-dictionary";
import { getHomeFor } from "@/lib/i18n/get-home";
import { getLocale } from "@/lib/platform/locale";

// Only the name for now: the home's description and Open Graph image are
// decided with the welcome's final design.
export const metadata: Metadata = { title: site.name };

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
        <WelcomeSlot home={getHomeFor(lang)} dict={dict} />
        <CaseIndex lang={lang} label={dict.casesHeading} />
      </div>
    </>
  );
}
