import { sizes } from "@/components/visual/sizes";
import { CoverMedia } from "@/components/visual/cover-media";
import { Image } from "@/lib/platform/image";
import { getLocale } from "@/lib/platform/locale";
import { resolveLocalized } from "@/visuals/localized";
import { cssRatio } from "@/visuals/ratio";
import { getCover, type CoverId } from "@/visuals/registry";

type CaseCoverProps = {
  id: CoverId;
  /** Site copy, from the case's frontmatter (coverAlt). */
  alt?: string;
};

/**
 * The cover at the top of a case page, above its title: the page draws it,
 * not the MDX. The same file as in the home's index, in a box with the
 * file's own ratio, never cropped and with no maximum height: from the
 * title's left edge to the section index's right edge from 1024 px, and
 * between the site's margins below (globals.css). Pending, it is a block of
 * colour, hidden from screen readers. In video, its poster loads first and
 * the video right after the page (CoverMedia).
 */
export async function CaseCover({ id, alt }: CaseCoverProps) {
  const entry = getCover(id);
  const style = { aspectRatio: cssRatio(entry.ratio ?? "16/9") };

  if (entry.kind === "image" && entry.source) {
    if (!alt) {
      throw new Error(
        `${id}: la portada ya tiene source y le falta coverAlt en el frontmatter del caso.`,
      );
    }
    const image = resolveLocalized(entry.source, await getLocale());
    return (
      <figure className="case-cover" style={style}>
        <Image asset={image} alt={alt} sizes={sizes.caseCover} priority />
      </figure>
    );
  }

  if (entry.kind === "video" && entry.source) {
    if (!alt) {
      throw new Error(
        `${id}: la portada ya tiene source y le falta coverAlt en el frontmatter del caso.`,
      );
    }
    const lang = await getLocale();
    const video = resolveLocalized(entry.source, lang);
    return (
      <figure className="case-cover" style={style}>
        <CoverMedia
          video={video}
          placeholder={entry.placeholder}
          still={resolveLocalized(entry.still, lang)}
          stillDark={entry.stillDark && resolveLocalized(entry.stillDark, lang)}
          alt={alt}
          sizes={sizes.caseCover}
          eager
        />
      </figure>
    );
  }

  return <div aria-hidden className="case-cover piece-pending" style={style} />;
}
