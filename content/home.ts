/**
 * The home page's copy, by language. Both languages must provide every field:
 * a missing one in content/<lang>/home.ts fails the typecheck.
 */
export type Home = {
  /** The welcome's label, above its title. */
  eyebrow: string;
  /**
   * The welcome's title: the page's h1, read as one. Who first, then the
   * role, which always takes its own line.
   */
  title: { name: string; role: string };
  /** The welcome's summary: one paragraph. */
  summary: string;
  /** For search engines and the card of a shared link; not on the page. */
  description: string;
};
