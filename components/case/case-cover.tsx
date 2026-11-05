import { CoverMedia } from "@/components/visual/cover-media";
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
 * not the MDX. The same 16:9 file as in the home's index, the window's full
 * width and flush with the header: whole below 1024 px, and from 1024 px
 * cropped from its centre to a share of the window's height (globals.css),
 * so only its safe area is sure to show. Pending, it is a block of colour,
 * hidden from screen readers. In video, its poster loads first and the
 * video right after the page (CoverMedia).
 */
export async function CaseCover({ id, alt }: CaseCoverProps) {
  const entry = getCover(id);

  if (entry.kind === "image" && entry.source) {
    if (!alt) {
      throw new Error(
        `${id}: la portada ya tiene source y le falta coverAlt en el frontmatter del caso.`,
      );
    }
    const image = resolveLocalized(entry.source, await getLocale());
    return (
      <figure className="case-cover">
        <Image asset={image} alt={alt} priority />
      </figure>
    );
  }

  if (entry.kind === "video" && entry.source) {
    if (!alt) {
      throw new Error(
        `${id}: la portada ya tiene source y le falta coverAlt en el frontmatter del caso.`,
      );
    }
    const video = resolveLocalized(entry.source, await getLocale());
    return (
      <figure className="case-cover">
        <CoverMedia
          video={video}
          placeholder={entry.placeholder}
          alt={alt}
          eager
        />
      </figure>
    );
  }

  return <div aria-hidden className="case-cover piece-pending" />;
}
