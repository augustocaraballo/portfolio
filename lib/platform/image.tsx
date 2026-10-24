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

type ImageProps = {
  asset: ImageAsset;
  /** "" for a decorative image. */
  alt: string;
  sizes?: string;
  /** Above the fold (a case's cover): load it first instead of lazily. */
  priority?: boolean;
  /**
   * Another file below 768 px, with its own composition (art direction): a
   * <picture> picks one by width and downloads only that one.
   */
  mobile?: ImageAsset;
};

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
  mobile,
}: ImageProps) {
  const common = {
    alt,
    sizes,
    loading: priority ? "eager" : "lazy",
    fetchPriority: priority ? "high" : undefined,
    className: "h-full w-full object-cover",
  } as const;

  if (mobile) {
    // The pattern of the next/image docs (Art direction): one srcSet per
    // file, and the <img> keeps the desktop file for browsers without
    // <picture>. The breakpoint is DESIGN.md's md, 768 px.
    const {
      props: { srcSet: desktopSrcSet, ...rest },
    } = getImageProps({
      ...common,
      src: asset.src,
      width: asset.width,
      height: asset.height,
    });
    const {
      props: { srcSet: mobileSrcSet },
    } = getImageProps({
      ...common,
      src: mobile.src,
      width: mobile.width,
      height: mobile.height,
    });
    return (
      // display: contents, so the <img> fills the frame as without <picture>.
      <picture className="contents">
        <source media="(width >= 48rem)" srcSet={desktopSrcSet} />
        <source media="(width < 48rem)" srcSet={mobileSrcSet} />
        <img {...rest} srcSet={desktopSrcSet} alt={alt} />
      </picture>
    );
  }

  return (
    <NextImage
      src={asset.src}
      width={asset.width}
      height={asset.height}
      placeholder={asset.blurDataURL ? "blur" : "empty"}
      blurDataURL={asset.blurDataURL}
      {...common}
    />
  );
}
