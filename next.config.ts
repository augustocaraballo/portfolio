import type { NextConfig } from "next";
import { entryLocale, locales } from "./content/locales";
import { site } from "./content/site";
import { isIndexable } from "./lib/site-env";

const nextConfig: NextConfig = {
  // Enables app/global-not-found.tsx (see docs/ARCHITECTURE.md, section 2).
  experimental: { globalNotFound: true },
  // Until launch, no search engine lists the site. A header and not a <meta>,
  // so it covers the CV's PDFs too. SITE_INDEXING=on removes it.
  async headers() {
    if (isIndexable()) return [];
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
  async redirects() {
    return [
      {
        // "/" has no page of its own: it sends visitors to the entry locale.
        // 307 (temporary), because the entry locale changes when English ships.
        source: "/",
        destination: `/${entryLocale}`,
        permanent: false,
      },
      // /es/cv and /en/cv lead to that language's PDF; while a language has no
      // PDF (null in site.ts), its URL serves the Spanish one. 307, because
      // file names can change.
      ...locales.map((locale) => ({
        source: `/${locale}/cv`,
        destination: site.cv[locale] ?? site.cv.es,
        permanent: false,
      })),
    ];
  },
};

export default nextConfig;
