import type { ReactNode } from "react";
import { Image } from "@/lib/platform/image";
import { getLocale } from "@/lib/platform/locale";
import { resolveLocalized } from "@/visuals/localized";
import { ratioOf } from "@/visuals/ratio";
import { getVisual, isCoverId, isVisualId, registry } from "@/visuals/registry";
import type { VisualEntry } from "@/visuals/types";
import { VisualFrame } from "./visual-frame";
import { VisualGallery } from "./visual-gallery";

/**
 * A pending piece without caption in production: "hide" renders nothing,
 * "block" renders its empty frame. "block" since phase 5 (DECISIONS.md), so
 * the design is reviewed with every piece's place already reserved.
 */
export const pendingWithoutCaption: "hide" | "block" = "block";

const development = process.env.NODE_ENV === "development";

// Video and recreations render with VisualVideo and ScaledRecreation, which
// arrive in phase 9. Until then a source for them must fail the build, not
// render nothing in silence. Checked once, when any page loads <Visual>.
const renderers = { video: "VisualVideo", component: "ScaledRecreation" };
for (const [id, entry] of Object.entries(registry) as [string, VisualEntry][]) {
  if ((entry.kind === "video" || entry.kind === "component") && entry.source) {
    throw new Error(
      `visuals/registry.ts: "${id}" es de tipo ${entry.kind}, pero ${renderers[entry.kind]} todavía no existe (fase 9). Deja la entrada sin source hasta entonces.`,
    );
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
