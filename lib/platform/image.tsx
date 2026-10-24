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
};

/**
 * The only place that uses next/image (docs/ARCHITECTURE.md, section 6). In
 * Next 16 `priority` is deprecated; the docs recommend eager loading with a
 * high fetch priority, which is what `priority` means here.
 */
export function Image({ asset, alt, sizes = "100vw", priority }: ImageProps) {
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
