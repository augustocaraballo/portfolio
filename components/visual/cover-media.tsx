import { imageSet } from "@/lib/platform/image";
import type { CoverFields, VideoAsset } from "@/visuals/types";
import { CoverVideo } from "./cover-video";

type CoverMediaProps = {
  video: VideoAsset;
  placeholder: CoverFields["placeholder"];
  /** The cover's alt; none when decorative (a card in the home's index). */
  alt?: string;
  /** The case page's cover: poster first, video on load. */
  eager?: boolean;
  sizes?: string;
};

/**
 * A cover in video, from its registry entry: the optimized posters, the
 * files per theme and the placeholder as a CSS colour. "paper" is the
 * theme's paper token, so the block matches the page in both themes.
 */
export function CoverMedia({
  video,
  placeholder,
  alt,
  eager,
  sizes = "100vw",
}: CoverMediaProps) {
  return (
    <CoverVideo
      poster={{
        light: imageSet(video.poster, sizes),
        dark: video.dark && imageSet(video.dark.poster, sizes),
      }}
      mp4={{ light: video.mp4, dark: video.dark?.mp4 }}
      posterTime={video.posterTime ?? 0}
      placeholder={placeholder === "paper" ? "var(--color-paper)" : placeholder}
      label={alt}
      eager={eager}
    />
  );
}
