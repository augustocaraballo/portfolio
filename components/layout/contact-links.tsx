import type { ReactNode } from "react";

type ExternalLinkProps = { href: string; notice: string; children: ReactNode };

/** Opens in a new tab and says so to screen readers. */
export function ExternalLink({ href, notice, children }: ExternalLinkProps) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> {notice}</span>
    </a>
  );
}
