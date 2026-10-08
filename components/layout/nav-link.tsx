"use client";

import type { ReactNode } from "react";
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

  return (
    <Link href={href} aria-current={current}>
      {children}
    </Link>
  );
}
