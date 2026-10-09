import type { ReactNode } from "react";

/** The address itself as the text, with mailto. */
export function EmailLink({ email }: { email: string }) {
  return <a href={`mailto:${email}`}>{email}</a>;
}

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
