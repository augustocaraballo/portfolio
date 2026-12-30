// The deployment's variables (docs/ARCHITECTURE.md, section 9). They are read
// when building: every page is static, so a change needs a new deployment.

/**
 * The site's public address, with no trailing slash. A production build on
 * Vercel fails without it, rather than publishing links to the wrong host.
 */
export function siteUrl(): string {
  const url = process.env.SITE_URL;
  if (url) return url.replace(/\/+$/, "");
  if (process.env.VERCEL_ENV === "production")
    throw new Error(
      "Falta SITE_URL en el entorno de producción de Vercel (la dirección del sitio, con https://).",
    );
  return "http://localhost:3000";
}

/** Closed unless the variable says "on", so forgetting it never exposes the site. */
export function isIndexable(): boolean {
  return process.env.SITE_INDEXING === "on";
}
