import NextLink from "next/link";
import type { ComponentProps } from "react";

type LinkProps = Omit<ComponentProps<"a">, "href"> & { href: string };

/** A link to another page of the site, with client-side navigation. */
export function Link(props: LinkProps) {
  return <NextLink {...props} />;
}
