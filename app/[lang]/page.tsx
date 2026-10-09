import type { Metadata } from "next";
import { CaseIndex } from "@/components/home/case-index";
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

  return (
    <>
      <WelcomeSlot home={getHomeFor(lang)} dict={dict} />
      <CaseIndex lang={lang} heading={dict.casesHeading} />
    </>
  );
}
