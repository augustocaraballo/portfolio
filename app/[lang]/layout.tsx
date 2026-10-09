import { Geist, Geist_Mono } from "next/font/google";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { mainId, SkipLink } from "@/components/layout/skip-link";
import { locales } from "@/content/locales";
import { getDictionaryFor } from "@/lib/i18n/get-dictionary";
import { HashHistory } from "@/lib/platform/hash-history";
import { getLocale } from "@/lib/platform/locale";
import { themeOverride } from "@/lib/review-overrides";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <SkipLink label={dict.skipLink} />
        <SiteHeader lang={lang} dict={dict} />
        <main id={mainId}>{children}</main>
        <SiteFooter dict={dict} />
        <HashHistory />
      </body>
    </html>
  );
}
