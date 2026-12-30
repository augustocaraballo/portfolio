import type { Dictionary } from "@/content/dictionary";
import { entryLocale, locales, type Locale } from "@/content/locales";
import { site } from "@/content/site";
import { equivalentPaths } from "@/lib/i18n/paths";
import { languageToggleOverride } from "@/lib/review-overrides";
import { trackAttrs } from "@/lib/platform/analytics";
import { Link } from "@/lib/platform/link";
import { ExternalLink } from "./contact-links";
import { Headroom } from "./headroom";
import { LanguageToggle } from "./language-toggle";
import { Logo } from "./logo";
import { NavLink } from "./nav-link";
import { ShortLabel } from "./short-label";

type SiteHeaderProps = { lang: Locale; dict: Dictionary };

// The selector appears when English is published. Until then, development can
// force it to review it; any build ignores the override.
const showLanguageToggle = entryLocale === "en" || languageToggleOverride();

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
    // starts below it. The logo goes before the name; under 640 px it stands
    // alone, set apart from the links by a wider gap than theirs (16 px of
    // row gap plus 24 of margin, 40 in all): both lead home, so the mark and
    // the navigation read as two groups. The language selector, when shown,
    // ends the row there, pushed right, at least 16 px from the links. Where
    // it does not fit (measured: under 342 px in Spanish, 350 in English) it
    // wraps to its own line, still at the right. Below 700 px the menu's
    // "Casos de estudio" and the language names shorten (ShortLabel).
    <Headroom
      retractsWithin={`${home}/work/`}
      className="site-header lg:sticky lg:top-0 lg:z-20"
    >
      <div className="rule-bleed bg-paper">
        <div className="site-header-row page-frame flex flex-wrap items-center justify-between gap-x-8 gap-y-1 pt-4 pb-3 max-sm:justify-start max-sm:gap-x-(--spacing-stack) sm:py-5 lg:content-center lg:py-0">
          {/* The name is the site's identity, never marked as current. The
            logo is decorative; the name gives the link its name at every
            width, and on a phone, where only the logo shows, it is there
            for screen readers. The row centres its items: the link is a
            flex box, with no text baseline of its own to align by. */}
          <Link
            href={home}
            className="logo-link inline-flex items-center gap-(--spacing-inline) font-semibold no-underline hover:underline max-sm:me-6"
          >
            {/* The frame is 32 px (8 base units), centred on the name's
                24 px line; its rules grow outside that box on hover. */}
            <Logo className="size-8 shrink-0" />
            <span className="max-sm:sr-only">{site.name}</span>
          </Link>
          <nav aria-label={dict.navLabel}>
            <ul className="site-nav">
              <li>
                <NavLink href={home} page={home} section={`${home}/work/`}>
                  <ShortLabel short={dict.navWorkShort} full={dict.navWork} />
                </NavLink>
              </li>
              <li>
                <NavLink href={`${home}/about`} page={`${home}/about`}>
                  {dict.navAbout}
                </NavLink>
              </li>
              <li>
                {/* A file, not a page: it opens in the browser's viewer, in a new
                tab (DECISIONS.md). Falls back to the Spanish PDF, and hrefLang
                says the file is in Spanish. */}
                <ExternalLink
                  href={cv}
                  notice={dict.newTabNotice}
                  hrefLang={cv === site.cv[lang] ? undefined : "es"}
                  event={trackAttrs("cv_download", { lang })}
                >
                  {dict.navCv}
                </ExternalLink>
              </li>
            </ul>
          </nav>
          {showLanguageToggle && (
            <div className="max-sm:ms-auto">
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
