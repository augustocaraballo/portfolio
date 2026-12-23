import type { ReactNode } from "react";

type ExternalLinkProps = {
  href: string;
  notice: string;
  hrefLang?: string;
  children: ReactNode;
};

/** Opens in a new tab and says so to screen readers. */
export function ExternalLink({
  href,
  notice,
  hrefLang,
  children,
}: ExternalLinkProps) {
  return (
    <a
      href={href}
      hrefLang={hrefLang}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <span className="sr-only"> {notice}</span>
    </a>
  );
}
