import type { CSSProperties } from "react";
import { Image } from "@/lib/platform/image";
import { cssRatio, ratioOf } from "@/visuals/ratio";
import type { ImageAsset } from "@/visuals/types";
import { sizes } from "./sizes";

type VisualGalleryProps = {
  photos: { key: string; image: ImageAsset }[];
  /** Site copy from the MDX, one per key (checked by remarkVisuals). */
  alts: Record<string, string>;
};

/**
 * The About's photos as a list, each one whole: its box reserves the file's
 * own ratio before it loads, so nothing shifts and nothing is cropped. No
 * caption, no link, no hover. Two columns on a phone and three from 640 px
 * (.gallery in globals.css), so each photo is drawn that share of the
 * About's body wide.
 */
export function VisualGallery({ photos, alts }: VisualGalleryProps) {
  return (
    <figure>
      {/* role="list": Safari drops the list semantics once list-style is none. */}
      <ul role="list" className="gallery">
        {photos.map(({ key, image }) => (
          <li
            key={key}
            style={
              {
                aspectRatio: cssRatio(ratioOf(image)),
                "--photo-ratio": image.width / image.height,
              } as CSSProperties
            }
          >
            <Image
              asset={image}
              alt={alts[key] ?? ""}
              sizes={sizes.aboutGallery}
            />
          </li>
        ))}
      </ul>
    </figure>
  );
}
