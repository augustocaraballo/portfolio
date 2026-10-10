import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { mainId, SkipLink } from "@/components/layout/skip-link";
import { locales } from "@/content/locales";
import { getDictionaryFor } from "@/lib/i18n/get-dictionary";
import { fontVariables } from "@/lib/platform/fonts";
import { HashHistory } from "@/lib/platform/hash-history";
import { getLocale } from "@/lib/platform/locale";
import { themeOverride } from "@/lib/review-overrides";
import "../globals.css";

// Prerender one version per locale; any other locale is a 404.
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const dynamicParams = false;

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const lang = await getLocale();
  const dict = getDictionaryFor(lang);

  return (
    <html
      lang={lang}
      data-theme={themeOverride()}
      className={`${fontVariables} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <SkipLink label={dict.skipLink} />
        <SiteHeader lang={lang} dict={dict} />
        <main id={mainId} className="pb-24 sm:pb-32">
          {children}
        </main>
        <SiteFooter dict={dict} />
        <HashHistory />
      </body>
    </html>
  );
}
