import type { ImageAsset, Ratio } from "./types";

/** A file's own ratio, from its width and height: nothing is cropped. */
export function ratioOf(asset: ImageAsset): Ratio {
  return `${asset.width}/${asset.height}`;
}

/** A ratio as CSS writes it: "16/9" becomes "16 / 9". */
export function cssRatio(ratio: Ratio): string {
  return ratio.replace("/", " / ");
}
