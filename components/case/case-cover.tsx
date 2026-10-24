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
 * not the MDX. A band the window's full width, flush with the header, with
 * its own files (CoverBand), not the home's 16:9 cover: the desktop file
 * from 768 px and the phone file below, both cropped to the band's height
 * (globals.css). Without a band it is the pending block, hidden from
 * screen readers.
 */
export async function CaseCover({ id, alt }: CaseCoverProps) {
  const { band } = getCover(id);

  if (!band) return <div aria-hidden className="case-cover piece-pending" />;

  if (!alt) {
    throw new Error(
      `${id}: la banda de la portada ya tiene archivo y le falta coverAlt en el frontmatter del caso.`,
    );
  }
  const locale = await getLocale();
  return (
    <figure className="case-cover">
      <Image
        asset={resolveLocalized(band.source, locale)}
        mobile={resolveLocalized(band.mobile, locale)}
        alt={alt}
        priority
      />
    </figure>
  );
}
