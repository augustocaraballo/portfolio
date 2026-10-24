import type { ComponentType } from "react";

// What each visual piece is: the registry's side of docs/ARCHITECTURE.md,
// section 5. No Next.js imports, so it moves to another framework as is.

/** An aspect ratio such as "16/9". */
export type Ratio = `${number}/${number}`;

/** An image file. An image imported in Next already has this shape. */
export type ImageAsset = {
  src: string;
  width: number;
  height: number;
  blurDataURL?: string;
};

export type VideoAsset = { mp4: string; webm?: string; poster: ImageAsset };

/** One source, or one per language for pieces with text (falls back to es). */
export type Localized<T> = T | { es: T; en?: T };

/**
 * The props a recreation component receives. Empty until ScaledRecreation
 * is built and decides them.
 */
export type RecreationProps = Record<string, never>;

type Recreation = () => Promise<{ default: ComponentType<RecreationProps> }>;

/**
 * A different composition for phones: its own source and ratio. Without it,
 * the desktop piece is scaled down. Typed only: rendering it (<picture>,
 * <source media>) and the breakpoint come with DESIGN.md.
 */
type Mobile<Source> = { ratio: Ratio; source: Localized<Source> };

type ImageEntry = {
  kind: "image";
  /** Without one, the file's own ratio: the image is never cropped. */
  ratio?: Ratio;
  source?: Localized<ImageAsset>;
  mobile?: Mobile<ImageAsset>;
};

type VideoEntry = {
  kind: "video";
  ratio: Ratio;
  source?: Localized<VideoAsset>;
  mobile?: Mobile<VideoAsset>;
};

type ComponentEntry = {
  kind: "component";
  ratio: Ratio;
  designWidth: number;
  source?: Recreation;
  /** Another width, and optionally another component, for phones. */
  mobile?: { ratio: Ratio; designWidth: number; source?: Recreation };
};

/**
 * The About's photo gallery: the same photos in every language, each with
 * its own ratio (no ratio for the whole) and its alt in the MDX, by key.
 */
type GalleryEntry = {
  kind: "gallery";
  ratio?: never;
  source?: { key: string; image: ImageAsset }[];
};

/** No file yet. Its kind may still be undecided. */
type PendingEntry = { kind?: undefined; ratio?: Ratio; source?: undefined };

export type VisualEntry =
  ImageEntry | VideoEntry | ComponentEntry | GalleryEntry | PendingEntry;

/** What a case cover adds to its piece (docs/ARCHITECTURE.md, Portadas). */
export type CoverFields = {
  /** Dominant color: the block shown while the cover loads. */
  placeholder: `#${string}`;
  /** A still frame in PNG or JPG: fallback for motion and base of the OG image. */
  still: Localized<ImageAsset>;
  /** Adaptation for Open Graph; without it, the cover (or its still) is used. */
  og?: Localized<ImageAsset>;
};

/**
 * The cover as a band at the top of its case page: the window's full width,
 * flush with the header, with a height of its own (--cover-band-height in
 * globals.css), so its ratio changes with the window and its file is
 * cropped (object-fit: cover). Its own files, not the home's 16:9 cover:
 * one for 768 px and up, one for phones (docs/ARCHITECTURE.md, Portadas).
 * Without a band, the page shows the pending block. Open Graph never comes
 * from the band (docs/ARCHITECTURE.md, SEO).
 */
export type CoverBand = {
  source: Localized<ImageAsset>;
  mobile: Localized<ImageAsset>;
};

/** The same entry with its source required, kind by kind. */
type WithSource<Entry> = Entry extends { source?: infer Source }
  ? Entry & { source: NonNullable<Source> }
  : never;

/**
 * A cover is pending, or a piece with its file plus CoverFields: once it
 * has a source, placeholder and still are required, and so is its ratio
 * (the home's index crops it on purpose). The band is apart: either can
 * have its files without the other.
 */
export type CoverEntry = (
  | PendingEntry
  | (WithSource<ImageEntry | VideoEntry | ComponentEntry> &
      CoverFields & { ratio: Ratio })
) & { band?: CoverBand };
