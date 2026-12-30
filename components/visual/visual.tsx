import type { ReactNode } from "react";
import { getDictionaryFor } from "@/lib/i18n/get-dictionary";
import { Image, imageSet } from "@/lib/platform/image";
import { getLocale } from "@/lib/platform/locale";
import { allLocalized, resolveLocalized } from "@/visuals/localized";
import { ratioOf } from "@/visuals/ratio";
import {
  getCover,
  getVisual,
  isCoverId,
  isVisualId,
  registry,
  type VisualId,
} from "@/visuals/registry";
import type { VisualEntry } from "@/visuals/types";
import {
  budgetWarnings,
  pauseAfterSeconds,
  videoFacts,
  videoFiles,
} from "@/visuals/video-budget";
import { CoverMedia } from "./cover-media";
import { VisualFrame } from "./visual-frame";
import { VisualGallery } from "./visual-gallery";
import { VisualVideo } from "./visual-video";

/**
 * A pending piece without caption in production: "hide" renders nothing,
 * "block" renders its empty frame. "block" since phase 5 (DECISIONS.md), so
 * the design is reviewed with every piece's place already reserved.
 */
export const pendingWithoutCaption: "hide" | "block" = "block";

const development = process.env.NODE_ENV === "development";

// Checked once, when any page loads <Visual>. Recreations render with
// ScaledRecreation, which arrives in phase 9: until then a source for one
// must fail the build, not render nothing in silence. A start time and a
// version per theme are cover rules (section 5, Portadas): VisualVideo
// ignores them, so a body video with either fails instead. A video over
// its budget is only a warning, in the build's output; a cover may be
// wider than a body video.
for (const [id, entry] of Object.entries(registry) as [string, VisualEntry][]) {
  if (entry.kind === "component" && entry.source) {
    throw new Error(
      `visuals/registry.ts: "${id}" es de tipo component, pero ScaledRecreation todavía no existe (fase 9). Deja la entrada sin source hasta entonces.`,
    );
  }
  if (entry.kind !== "video" || !entry.source) continue;
  const cover = isCoverId(id as VisualId);
  const sources = [entry.source, entry.mobile?.source].flatMap((source) =>
    source ? allLocalized(source) : [],
  );
  for (const video of sources) {
    if (!cover && (video.dark || video.posterTime)) {
      throw new Error(
        `visuals/registry.ts: "${id}": dark y posterTime son solo de las portadas; VisualVideo no los usa. Quítalos de la pieza.`,
      );
    }
    for (const mp4 of videoFiles(video))
      for (const warning of budgetWarnings(mp4, videoFacts(mp4), { cover }))
        console.warn(`Presupuesto de video: ${warning}`);
  }
}

export type VisualProps = {
  /** A string: the MDX is not type-checked, so the id is checked here. */
  id: string;
  /** Site copy, shown under the piece. */
  caption?: string;
  /** Site copy: required once the piece has a source, unless decorative. */
  alt?: string;
  /** A gallery's alts, by key: site copy, one for each photo. */
  alts?: Record<string, string>;
  /**
   * Hidden from screen readers, with no caption: for a cover inside a card
   * whose link already names the case.
   */
  decorative?: boolean;
  /**
   * How wide the piece is drawn (components/visual/sizes.ts). The page sets
   * it, never the MDX: it knows where the piece sits.
   */
  sizes?: string;
  /**
   * An image that only shows where this media query matches: elsewhere it
   * is not downloaded. The page sets it, never the MDX.
   */
  media?: string;
  /** Production notes: never copy, never rendered in production. */
  children?: ReactNode;
};

/**
 * Looks the piece up in the registry and decides what to render. Production
 * never renders the children, so the notes reach neither the HTML nor the
 * RSC payload.
 */
export async function Visual({
  id,
  caption,
  alt,
  alts,
  decorative = false,
  sizes,
  media,
  children,
}: VisualProps) {
  if (!isVisualId(id)) {
    throw new Error(
      `<Visual id="${id}">: el id no está en visuals/registry.ts. Agrégalo ahí o corrige el id en el MDX.`,
    );
  }

  const entry: VisualEntry = getVisual(id);
  const shownCaption = decorative ? undefined : caption;

  if (entry.kind === "image" && entry.source) {
    if (!decorative && !alt) {
      throw new Error(
        `<Visual id="${id}">: la pieza ya tiene source y le falta el alt en el MDX.`,
      );
    }
    const image = resolveLocalized(entry.source, await getLocale());
    return (
      <VisualFrame
        ratio={entry.ratio ?? ratioOf(image)}
        caption={shownCaption}
        decorative={decorative}
      >
        <Image
          asset={image}
          alt={decorative ? "" : (alt ?? "")}
          sizes={sizes}
          priority={isCoverId(id) && !decorative}
          media={media}
        />
      </VisualFrame>
    );
  }

  if (entry.kind === "video" && entry.source) {
    if (!decorative && !alt) {
      throw new Error(
        `<Visual id="${id}">: la pieza ya tiene source y le falta el alt en el MDX.`,
      );
    }
    const lang = await getLocale();
    const video = resolveLocalized(entry.source, lang);
    // A cover in a card of the home's index: its own rules (section 5,
    // Portadas), with no controls.
    if (isCoverId(id)) {
      const cover = getCover(id);
      if (!("placeholder" in cover)) throw new Error(`${id}: sin placeholder.`);
      return (
        <VisualFrame
          ratio={entry.ratio}
          caption={shownCaption}
          decorative={decorative}
        >
          <CoverMedia
            video={video}
            placeholder={cover.placeholder}
            still={resolveLocalized(cover.still, lang)}
            stillDark={
              cover.stillDark && resolveLocalized(cover.stillDark, lang)
            }
            alt={decorative ? undefined : alt}
            sizes={sizes}
          />
        </VisualFrame>
      );
    }
    const dict = getDictionaryFor(lang);
    // Read from the file when the page is built, so the button is there
    // from the first paint instead of after the video loads.
    const pausable = videoFacts(video.mp4).seconds > pauseAfterSeconds;
    return (
      <VisualFrame
        ratio={entry.ratio}
        caption={shownCaption}
        decorative={decorative}
      >
        <VisualVideo
          mp4={video.mp4}
          webm={video.webm}
          poster={imageSet(video.poster, sizes)}
          label={decorative ? undefined : alt}
          pausable={pausable}
          pauseLabel={dict.videoPause}
          playLabel={dict.videoPlay}
          restartLabel={dict.videoRestart}
        />
      </VisualFrame>
    );
  }

  if (entry.kind === "gallery" && entry.source) {
    const missing = entry.source.filter(({ key }) => !alts?.[key]?.trim());
    if (missing.length > 0) {
      throw new Error(
        `<Visual id="${id}">: faltan alts en el MDX para ${missing.map(({ key }) => `"${key}"`).join(", ")}.`,
      );
    }
    return <VisualGallery photos={entry.source} alts={alts ?? {}} />;
  }

  // Everything else is pending: no source yet.

  if (development) {
    // 16:9 is a minimum here: long notes make the frame grow.
    // The label is a development aid, not site copy, so it is not in ui.ts.
    return (
      <div data-visual-id={id}>
        <VisualFrame
          ratio={entry.ratio}
          caption={shownCaption}
          pending
          decorative={decorative}
          className="my-8 rounded-lg border-2 border-dashed border-border bg-muted p-6 text-sm text-muted-foreground [&_figcaption]:mt-4 [&_figcaption]:border-t [&_figcaption]:border-border [&_figcaption]:pt-4 [&_figcaption]:text-foreground"
        >
          <p className="font-mono text-xs">
            Pieza pendiente · {entry.ratio ?? "proporción por definir"} · {id}
          </p>
          <div className="mt-4 space-y-2">{children}</div>
        </VisualFrame>
      </div>
    );
  }

  if (!shownCaption && pendingWithoutCaption === "hide") return null;

  return (
    <VisualFrame
      ratio={entry.ratio}
      caption={shownCaption}
      pending
      decorative={decorative}
    />
  );
}
