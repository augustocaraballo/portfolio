import { z } from "zod";
import { caseIds } from "@/content/routes";
import { caseCovers, getCover } from "@/visuals/registry";

// Search and Open Graph description. Optional while Augusto writes it (a marked
// gap): content:check lists the pages without one, and it is never generated.
const description = z.string().min(1).optional();

// strictObject rejects unknown fields, so a misspelled key fails instead of
// being silently ignored.
// The cover's alt is copy, so it lives here, by language; the page draws the
// cover from caseCovers. Optional while the cover is pending, required once
// it or its band has a source, like a piece's alt in the MDX. The band says
// the same as the cover, so it shares the alt.
export const caseFrontmatter = z
  .strictObject({
    id: z.enum(caseIds),
    order: z.number().int().positive(),
    title: z.string().min(1),
    context: z.string().min(1),
    year: z.number().int(),
    tags: z.array(z.string().min(1)).min(1),
    description,
    coverAlt: z.string().trim().min(1).optional(),
  })
  .superRefine(({ id, coverAlt }, ctx) => {
    const cover = getCover(caseCovers[id]);
    if ((cover.source || cover.band) && !coverAlt) {
      ctx.addIssue({
        code: "custom",
        path: ["coverAlt"],
        message: `la portada (${caseCovers[id]}) ya tiene archivo: agrega coverAlt con su texto alternativo.`,
      });
    }
  });

// No description: the About is for visitors already on the site, so it is not
// shared or indexed for search (see DECISIONS.md).
export const aboutFrontmatter = z.strictObject({
  id: z.literal("about"),
  title: z.string().min(1),
});

export type CaseFrontmatter = z.infer<typeof caseFrontmatter>;
export type AboutFrontmatter = z.infer<typeof aboutFrontmatter>;
