/**
 * The home page's copy, by language. Both languages must provide every field:
 * a missing one in content/<lang>/home.ts fails the typecheck.
 */
export type Home = {
  /** The welcome's short summary: two lines, one sentence each. */
  summary: [string, string];
};
