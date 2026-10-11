import { VisualFrame } from "@/components/visual/visual-frame";
import { Image } from "@/lib/platform/image";
import { getLocale } from "@/lib/platform/locale";
import { resolveLocalized } from "@/visuals/localized";
import { getCover, type CoverId } from "@/visuals/registry";

type CaseCoverProps = {
  id: CoverId;
  /** Site copy, from the case's frontmatter (coverAlt). */
  alt?: string;
};

/**
 * The cover at the top of a case page, above its title: the page draws it,
 * not the MDX. It takes the band's ratios (CoverBand), not the 3:2 of the
 * home's index. Pending, it is the frame with its corner marks, without
 * colour; video and recreations fail the build until phase 9 (visual.tsx).
 */
export async function CaseCover({ id, alt }: CaseCoverProps) {
  const entry = getCover(id);
  const { band } = entry;

  if (entry.kind === "image" && entry.source) {
    if (!alt) {
      throw new Error(
        `${id}: la portada ya tiene source y le falta coverAlt en el frontmatter del caso.`,
      );
    }
    const image = resolveLocalized(entry.source, await getLocale());
    return (
      <VisualFrame
        ratio={band.ratio}
        mobileRatio={band.mobile.ratio}
        className="case-cover"
      >
        <Image asset={image} alt={alt} priority />
      </VisualFrame>
    );
  }

  return (
    <VisualFrame
      ratio={band.ratio}
      mobileRatio={band.mobile.ratio}
      pending
      className="case-cover"
    />
  );
}
