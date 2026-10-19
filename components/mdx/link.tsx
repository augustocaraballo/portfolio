import type { ComponentProps } from "react";
import { ExternalLink } from "@/components/layout/contact-links";
import { getDictionaryFor } from "@/lib/i18n/get-dictionary";
import { getLocale } from "@/lib/platform/locale";

/**
 * Whether a link leaves the site: an absolute http(s) URL. The site's own
 * links in the MDX are relative paths or anchors, and content/site.ts holds
 * no domain to compare with yet.
 */
const leavesSite = (href: string | undefined): href is string =>
  href !== undefined && /^https?:\/\//i.test(href);

/**
 * Every link in the MDX. One that leaves the site opens in a new tab and
 * says so to screen readers, like the footer's; the rest stay as they are.
 */
export async function MdxLink({
  href,
  children,
  ...props
}: ComponentProps<"a">) {
  if (!leavesSite(href))
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  const dict = getDictionaryFor(await getLocale());
  return (
    <ExternalLink href={href} notice={dict.newTabNotice}>
      {children}
    </ExternalLink>
  );
}
