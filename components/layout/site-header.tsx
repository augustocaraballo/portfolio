import type { Dictionary } from "@/content/dictionary";
import type { Locale } from "@/content/locales";
import { casesAnchor } from "@/content/routes";
import { site } from "@/content/site";
import { Link } from "@/lib/platform/link";
import { NavLink } from "./nav-link";

type SiteHeaderProps = { lang: Locale; dict: Dictionary };

export function SiteHeader({ lang, dict }: SiteHeaderProps) {
  const home = `/${lang}`;
  const cv = site.cv[lang] ?? site.cv.es;

  return (
    <header>
      {/* The name is the site's identity, never marked as current. */}
      <Link href={home}>{site.name}</Link>
      <nav aria-label={dict.navLabel}>
        <ul>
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
    </header>
  );
}
