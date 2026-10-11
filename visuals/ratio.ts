import type { ImageAsset, Ratio } from "./types";

/** A file's own ratio, from its width and height: nothing is cropped. */
export function ratioOf(asset: ImageAsset): Ratio {
  return `${asset.width}/${asset.height}`;
}
