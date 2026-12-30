import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-env";

// Crawling is always allowed, even while the site is not indexed: a crawler
// that may not enter never reads the noindex header (next.config.ts).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl()}/sitemap.xml`,
  };
}
