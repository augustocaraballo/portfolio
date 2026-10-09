"use client";

import type { MouseEvent, ReactNode } from "react";
import { cancelArrival, focusOnArrival } from "@/lib/platform/focus-on-arrival";
import { Link } from "@/lib/platform/link";
import { usePathname } from "@/lib/platform/navigation";

type NavLinkProps = {
  href: string;
  /** Path where this link is the current page: aria-current="page". */
  page: string;
  /** Path prefix of the section it leads to: aria-current="true" inside it. */
  section?: string;
  children: ReactNode;
};

/**
 * A header link that marks itself as current. Static pages are prerendered
 * with their pathname, so aria-current is already in the HTML without
 * JavaScript; the client only keeps it in sync on navigation.
 */
export function NavLink({ href, page, section, children }: NavLinkProps) {
  const pathname = usePathname();
  const current =
    pathname === page
      ? "page"
      : section && pathname.startsWith(section)
        ? "true"
        : undefined;

  // A plain click on a #anchor link moves focus there once it arrives (see
  // focusOnArrival). Any other click cancels a pending move; modified clicks
  // open elsewhere and leave this page alone.
  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    cancelArrival();
    const plain =
      event.button === 0 &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey;
    if (plain && href.includes("#")) focusOnArrival(href);
  };

  return (
    <Link href={href} aria-current={current} onClick={onClick}>
      {children}
    </Link>
  );
}
