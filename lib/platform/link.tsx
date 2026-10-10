"use client";

import NextLink from "next/link";
import type { ComponentProps, MouseEvent } from "react";

type LinkProps = Omit<ComponentProps<"a">, "href"> & { href: string };

/**
 * A link to another page of the site, with client-side navigation.
 *
 * A plain click on a link to the page already on screen (the name or "Work"
 * on the home page) goes back to its top, as a native link would. Next keeps
 * the scroll position while the page is still visible ("scroll" in its Link
 * reference), so on its own that click would do nothing.
 */
export function Link({ onClick, ...props }: LinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    const plain =
      !event.defaultPrevented &&
      event.button === 0 &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey;
    if (!plain) return;
    const url = new URL(props.href, window.location.href);
    const samePage =
      !url.hash &&
      url.pathname === window.location.pathname &&
      url.search === window.location.search;
    if (samePage) window.scrollTo(0, 0);
  };

  return <NextLink {...props} onClick={handleClick} />;
}
