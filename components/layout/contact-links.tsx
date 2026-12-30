import type { ReactNode } from "react";
import type { trackAttrs } from "@/lib/platform/analytics";

type ExternalLinkProps = {
  href: string;
  notice: string;
  hrefLang?: string;
  /** What the click counts as; none for a link that is not measured. */
  event?: ReturnType<typeof trackAttrs>;
  children: ReactNode;
};

/** Opens in a new tab and says so to screen readers. */
export function ExternalLink({
  href,
  notice,
  hrefLang,
  event,
  children,
}: ExternalLinkProps) {
  return (
    <a
      href={href}
      hrefLang={hrefLang}
      target="_blank"
      rel="noopener noreferrer"
      {...event}
    >
      {children}
      <span className="sr-only"> {notice}</span>
    </a>
  );
}
