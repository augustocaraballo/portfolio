import type { Dictionary } from "@/content/dictionary";
import { entryLocale, locales, type Locale } from "@/content/locales";
import { site } from "@/content/site";
import { equivalentPaths } from "@/lib/i18n/paths";
import { languageToggleOverride } from "@/lib/review-overrides";
import { Link } from "@/lib/platform/link";
import { Headroom } from "./headroom";
import { LanguageToggle } from "./language-toggle";
import { NavLink } from "./nav-link";

type SiteHeaderProps = { lang: Locale; dict: Dictionary };

// The selector appears when English is published. Until then, development can
// force it to review it; any build ignores the override.
const showLanguageToggle = entryLocale === "en" || languageToggleOverride();

/** The name's initials ("AC"): the header's mark on a phone. */
const monogram = site.name
  .split(/\s+/)
  .map((word) => word[0])
  .join("");

export function SiteHeader({ lang, dict }: SiteHeaderProps) {
  const home = `/${lang}`;
  const cv = site.cv[lang] ?? site.cv.es;

  return (
    // Sticky at every width (DECISIONS.md). In the cases, headroom: it
    // slides away while reading down and comes back on the way up; on the
    // home and the About, the main navigation, it stays. Without
    // JavaScript, sticky from 1024 px only, with one fixed height
    // (.site-header-row, globals.css); the section rail and the home's
    // welcome follow that height. The bar carries the paper, so
    // nothing shows through, and the line under it, edge to edge; the page
    // starts below it. Under 640 px the name is its monogram, set apart
    // from the links by a wider gap than theirs: both lead home, so the
    // mark and the navigation read as two groups. The language selector,
    // when shown, takes its own line there.
    <Headroom
      retractsWithin={`${home}/work/`}
      className="site-header lg:sticky lg:top-0 lg:z-20"
    >
      <div className="rule-bleed bg-paper">
        <div className="site-header-row page-frame flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 pt-4 pb-3 max-sm:justify-start max-sm:gap-x-(--spacing-module) sm:py-5 lg:content-center lg:py-0">
          {/* The name is the site's identity, never marked as current. On a
            phone it shows the monogram; its name is still the full one
            ("AC, Augusto Caraballo"), with the visible word in it. */}
          <Link
            href={home}
            className="py-1 font-semibold no-underline hover:underline"
          >
            <span className="sm:hidden">
              {monogram}
              <span className="sr-only">, {site.name}</span>
            </span>
            <span className="max-sm:hidden">{site.name}</span>
          </Link>
          <nav aria-label={dict.navLabel}>
            <ul className="site-nav flex flex-wrap gap-x-(--spacing-stack) gap-y-1 sm:gap-x-7">
              <li>
                <NavLink href={home} page={home} section={`${home}/work/`}>
                  {dict.navWork}
                </NavLink>
              </li>
              <li>
                <NavLink href={`${home}/about`} page={`${home}/about`}>
                  {dict.navAbout}
                </NavLink>
              </li>
              <li>
                {/* A file, not a page: a plain link. Falls back to the Spanish PDF,
                and hrefLang tells the visitor the file is in Spanish. */}
                <a
                  href={cv}
                  hrefLang={cv === site.cv[lang] ? undefined : "es"}
                  download
                >
                  {dict.navCv}
                </a>
              </li>
            </ul>
          </nav>
          {showLanguageToggle && (
            <div className="max-sm:basis-full max-sm:text-right">
              <LanguageToggle
                current={lang}
                equivalents={
                  Object.fromEntries(
                    locales.map((to) => [to, equivalentPaths(lang, to)]),
                  ) as Record<Locale, Record<string, string>>
                }
                label={dict.languageLabel}
              />
            </div>
          )}
        </div>
      </div>
    </Headroom>
  );
}
