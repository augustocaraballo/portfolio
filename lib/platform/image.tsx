import NextImage, { getImageProps } from "next/image";
import type { ImageAsset } from "@/visuals/types";

/**
 * The URL of an optimized copy of an image, for an attribute that takes a
 * URL instead of an <img>, such as a video's poster. It asks for the file's
 * own width; the optimizer never makes it larger than the file.
 */
export function imageUrl(asset: ImageAsset): string {
  const { props } = getImageProps({
    src: asset.src,
    width: asset.width,
    height: asset.height,
    alt: "",
  });
  return props.src;
}

/** An optimized image as plain attributes, for an <img> or a <source>. */
export type ImageSet = {
  src: string;
  srcSet?: string;
  sizes?: string;
  width: number;
  height: number;
};

/**
 * The optimized attributes of an image, for a component that draws its own
 * <img> (a cover's poster, which must know when it has loaded).
 */
export function imageSet(asset: ImageAsset, sizes = "100vw"): ImageSet {
  const { props } = getImageProps({
    src: asset.src,
    width: asset.width,
    height: asset.height,
    alt: "",
    sizes,
  });
  return {
    src: props.src,
    srcSet: props.srcSet,
    sizes: props.sizes,
    width: asset.width,
    height: asset.height,
  };
}

type ImageProps = {
  asset: ImageAsset;
  /** "" for a decorative image. */
  alt: string;
  sizes?: string;
  /** Above the fold (a case's cover): load it first instead of lazily. */
  priority?: boolean;
  /**
   * A media query: the image loads only where it matches. Elsewhere the
   * <img> keeps a 1 px inline GIF, so nothing is downloaded (display: none
   * alone does not stop a browser from fetching an image).
   */
  media?: string;
};

/** A transparent 1 × 1 GIF, inline: an <img> source that fetches nothing. */
const emptyImage =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

/**
 * The only place that uses next/image (docs/ARCHITECTURE.md, section 6). In
 * Next 16 `priority` is deprecated; the docs recommend eager loading with a
 * high fetch priority, which is what `priority` means here.
 */
export function Image({
  asset,
  alt,
  sizes = "100vw",
  priority,
  media,
}: ImageProps) {
  if (media) {
    // Art direction with one source, as the next/image docs show it: the
    // optimized srcset only applies where `media` matches.
    const { props } = getImageProps({
      src: asset.src,
      width: asset.width,
      height: asset.height,
      alt,
      sizes,
    });
    return (
      <picture className="block h-full w-full">
        <source media={media} srcSet={props.srcSet} sizes={props.sizes} />
        {/* The <img> of the <picture>: its srcset comes from getImageProps. */}
        <img
          src={emptyImage}
          alt={alt}
          width={asset.width}
          height={asset.height}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="h-full w-full object-cover"
        />
      </picture>
    );
  }
  return (
    <NextImage
      src={asset.src}
      width={asset.width}
      height={asset.height}
      alt={alt}
      sizes={sizes}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      placeholder={asset.blurDataURL ? "blur" : "empty"}
      blurDataURL={asset.blurDataURL}
      className="h-full w-full object-cover"
    />
  );
}
