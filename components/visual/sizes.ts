// `sizes` for next/image: how wide a piece is drawn at each viewport, so the
// browser downloads a file that fits instead of one as wide as the screen.
// An HTML attribute is read before any CSS, so it cannot use var(--…): the
// layout tokens are copied here exactly as app/globals.css writes them, and
// content:check fails if any of them stops matching.

/** The tokens the widths below depend on, as written in app/globals.css. */
export const layoutTokens = {
  "--breakpoint-sm": "40rem",
  "--breakpoint-lg": "64rem",
  "--breakpoint-xl": "80rem",
  "--container-frame": "75.5rem",
  "--container-margin": "6rem",
  "--container-column": "48rem",
  "--container-rail": "14rem",
  "--spacing-gutter": "clamp(1rem, 0.1rem + 3.75vw, 2.5rem)",
  "--spacing-content-inset": "clamp(1rem, -10.5035rem + 31.0905vw, 9.375rem)",
  "--spacing-column": "clamp(1.5rem, 0.5rem + 2vw, 2.5rem)",
} as const;

type Token = keyof typeof layoutTokens;

const remPx = 16;

/** A token's value in px at a viewport width: "8rem" or "clamp(…rem, …rem + …vw, …rem)". */
function px(token: Token, viewport: number): number {
  const value = layoutTokens[token];
  const rem = /^(-?[\d.]+)rem$/.exec(value);
  if (rem) return Number(rem[1]) * remPx;
  const clamp =
    /^clamp\((-?[\d.]+)rem, (-?[\d.]+)rem \+ (-?[\d.]+)vw, (-?[\d.]+)rem\)$/.exec(
      value,
    );
  if (clamp) {
    const [min, base, slope, max] = clamp.slice(1).map(Number);
    const preferred = base * remPx + (slope * viewport) / 100;
    return Math.min(Math.max(preferred, min * remPx), max * remPx);
  }
  throw new Error(`components/visual/sizes.ts: no sé leer ${token}: ${value}`);
}

/**
 * The About body's width: below 1024 px, the window less the content inset
 * on each side; from 1024 px, the case's read column: the frame less the
 * case's side padding (--container-margin and a gap), the rail and their
 * gaps, at most --container-column.
 */
function aboutBody(viewport: number): number {
  if (viewport < px("--breakpoint-lg", viewport))
    return viewport - 2 * px("--spacing-content-inset", viewport);
  const gutter = px("--spacing-gutter", viewport);
  const frame = Math.min(
    px("--container-frame", viewport),
    viewport - 2 * gutter,
  );
  const column = px("--spacing-column", viewport);
  return Math.min(
    px("--container-column", viewport),
    frame -
      (px("--container-margin", viewport) + column) -
      (px("--container-rail", viewport) + 2 * column),
  );
}

/**
 * A case's cover: below 1024 px, the window less the gutter on each side
 * (the site's margins, like a card in the home's index); from 1024 px, from
 * the title's column to the section index's (read-start to rail-end): the
 * frame less the case's side padding, which adds up to --container-margin
 * and one column gap (page-grid, globals.css).
 */
function caseCover(viewport: number): number {
  const gutter = px("--spacing-gutter", viewport);
  const frame = Math.min(
    px("--container-frame", viewport),
    viewport - 2 * gutter,
  );
  if (viewport < px("--breakpoint-lg", viewport)) return frame;
  return (
    frame -
    px("--container-margin", viewport) -
    px("--spacing-column", viewport)
  );
}

/** Two pieces in a row side by side from 640 px, the column between them. */
function aboutPair(viewport: number): number {
  const body = aboutBody(viewport);
  if (viewport < px("--breakpoint-sm", viewport)) return body;
  return (body - px("--spacing-column", viewport)) / 2;
}

/**
 * The portrait beside the title and the first paragraph, from 1024 px only
 * (it is not loaded below): 90 % of three of the body's ten grid columns
 * and the two gaps inside them.
 */
function aboutPortrait(viewport: number): number {
  const body = aboutBody(viewport);
  const gap = px("--spacing-column", viewport);
  return (((body - 9 * gap) / 10) * 3 + 2 * gap) * 0.9;
}

/**
 * One `sizes` entry: the width as calc(vw + rem), the straight line through
 * its width at the two viewports given. Inside one breakpoint the layout is
 * linear but for a clamp's corner, so the line stays within a pixel or two.
 */
function line(width: (viewport: number) => number, from: number, to: number) {
  const slope = (width(to) - width(from)) / (to - from);
  const vw = Math.round(slope * 100 * 100) / 100;
  const rem = Math.round(((width(from) - slope * from) / remPx) * 100) / 100;
  return `calc(${vw}vw ${rem < 0 ? "-" : "+"} ${Math.abs(rem)}rem)`;
}

/**
 * The entries from the widest breakpoint down. Each range is measured at its
 * first and last pixel; the open one above 1280 px, at 1440 px (the design's
 * width), and the one below 640 px from 390 px (the phone design). These are sample points, not
 * layout values.
 */
function sizesFor(width: (viewport: number) => number): string {
  const sm = px("--breakpoint-sm", 0);
  const lg = px("--breakpoint-lg", 0);
  const xl = px("--breakpoint-xl", 0);
  const media = (token: Token) => `(min-width: ${layoutTokens[token]})`;
  return [
    `${media("--breakpoint-xl")} ${line(width, xl, 1440)}`,
    `${media("--breakpoint-lg")} ${line(width, lg, xl - 1)}`,
    `${media("--breakpoint-sm")} ${line(width, sm, lg - 1)}`,
    line(width, 390, sm - 1),
  ].join(", ");
}

/** The gallery's columns: two on a phone, three from 640 px, less the gaps. */
function aboutGalleryColumn(viewport: number): number {
  const columns = viewport < px("--breakpoint-sm", viewport) ? 2 : 3;
  const gaps = (columns - 1) * px("--spacing-column", viewport);
  return (aboutBody(viewport) - gaps) / columns;
}

/** Each layout's `sizes`, by where the piece sits. */
export const sizes = {
  /** A piece in the About: full width on a phone, half from 640 px. */
  aboutPair: sizesFor(aboutPair),
  /** A case's cover, from the title's left edge to the index's right edge. */
  caseCover: sizesFor(caseCover),
  /** The About's portrait: 90 % of 3 of the body's 10 columns, from 1024 px. */
  aboutPortrait: sizesFor(aboutPortrait),
  /** A photo of the About's gallery: one of two columns, three from 640 px. */
  aboutGallery: sizesFor(aboutGalleryColumn),
};
