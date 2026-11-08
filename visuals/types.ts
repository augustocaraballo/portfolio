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

/** One video file and the frame that stands in for it. */
export type VideoFile = { mp4: string; webm?: string; poster: ImageAsset };

export type VideoAsset = VideoFile & {
  /**
   * Seconds into the video where the poster was taken (0 by default). A
   * cover starts playing there, so the switch from poster to video does not
   * jump; it then loops from the start as usual. Covers only.
   */
  posterTime?: number;
  /**
   * The dark-theme version, picked by prefers-color-scheme: same length,
   * same posterTime. Covers only (today, c3-portada).
   */
  dark?: VideoFile;
};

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
  /**
   * The block shown while the cover loads: its poster's dominant colour, or
   * "paper", the theme's paper token, for a cover that opens and closes on
   * the paper and must look transparent in both themes.
   */
  placeholder: `#${string}` | "paper";
  /**
   * A still frame in PNG or JPG: fallback for motion and base of the OG
   * image. For a cover with a video per theme, the light one.
   */
  still: Localized<ImageAsset>;
  /** The dark theme's still, for a cover with a video per theme. */
  stillDark?: Localized<ImageAsset>;
  /** Adaptation for Open Graph; without it, the cover (or its still) is used. */
  og?: Localized<ImageAsset>;
};

/** The same entry with its source required, kind by kind. */
type WithSource<Entry> = Entry extends { source?: infer Source }
  ? Entry & { source: NonNullable<Source> }
  : never;

/**
 * A cover is pending, or a piece with its file plus CoverFields: once it
 * has a source, placeholder and still are required, and so is its ratio
 * (today 640/303, from 2560 × 1212 files). One file for both uses, whole in both: the home's index and the
 * cover's box on its case page, which takes this ratio and never crops
 * (docs/ARCHITECTURE.md, Portadas).
 */
export type CoverEntry =
  | PendingEntry
  | (WithSource<ImageEntry | VideoEntry | ComponentEntry> &
      CoverFields & { ratio: Ratio });
