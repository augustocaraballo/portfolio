import type { Dictionary } from "@/content/dictionary";
import { entryLocale, locales, type Locale } from "@/content/locales";
import { casesAnchor } from "@/content/routes";
import { site } from "@/content/site";
import { equivalentPaths } from "@/lib/i18n/paths";
import { languageToggleOverride } from "@/lib/review-overrides";
import { Link } from "@/lib/platform/link";
import { LanguageToggle } from "./language-toggle";
import { NavLink } from "./nav-link";

type SiteHeaderProps = { lang: Locale; dict: Dictionary };

// The selector appears when English is published. Until then, development can
// force it to review it; any build ignores the override.
const showLanguageToggle = entryLocale === "en" || languageToggleOverride();

export function SiteHeader({ lang, dict }: SiteHeaderProps) {
  const home = `/${lang}`;
  const cv = site.cv[lang] ?? site.cv.es;

  return (
    // Not sticky (DECISIONS.md): anchors and focus never land under it. The
    // line under it runs edge to edge; every page's field starts below it.
    <header className="rule-bleed">
      <div className="page-frame flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 pt-4 pb-3 sm:py-5">
        {/* The name is the site's identity, never marked as current. */}
        <Link
          href={home}
          className="py-1 font-semibold no-underline hover:underline"
        >
          {site.name}
        </Link>
        <nav aria-label={dict.navLabel}>
          <ul className="site-nav flex flex-wrap gap-x-5 gap-y-1 sm:gap-x-7">
            <li>
              <NavLink
                href={`${home}#${casesAnchor[lang]}`}
                page={home}
                section={`${home}/work/`}
              >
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
          <LanguageToggle
            current={lang}
            equivalents={
              Object.fromEntries(
                locales.map((to) => [to, equivalentPaths(lang, to)]),
              ) as Record<Locale, Record<string, string>>
            }
            label={dict.languageLabel}
          />
        )}
      </div>
    </header>
  );
}
