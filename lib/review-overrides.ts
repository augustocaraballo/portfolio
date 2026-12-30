import { site } from "@/content/site";

// The review override in content/site.ts exists only to look at the site
// while designing it. It counts in development alone: NODE_ENV is fixed when
// building, so any build ignores it (docs/ARCHITECTURE.md, section 8).
const development = process.env.NODE_ENV === "development";

/** The data-theme for <html>: a forced theme in development, else none. */
export function themeOverride(): "light" | "dark" | undefined {
  return development && site.theme !== "system" ? site.theme : undefined;
}

/**
 * The overrides set to something other than their normal value, whatever
 * NODE_ENV is: content:check fails on them so none stays committed by
 * mistake (the second lock of each one).
 */
export function committedOverrides(): string[] {
  const set: string[] = [];
  if (site.theme !== "system")
    set.push(`theme es "${site.theme}": vuelve a "system".`);
  return set;
}
