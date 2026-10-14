/**
 * The home page's copy, by language. Both languages must provide every field:
 * a missing one in content/<lang>/home.ts fails the typecheck.
 */
export type Home = {
  /** The welcome's label, above its title. */
  eyebrow: string;
  /** The welcome's title: the page's h1. */
  title: string;
  /** The welcome's summary: one paragraph. */
  summary: string;
};
