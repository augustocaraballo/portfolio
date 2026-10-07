import { z } from "zod";
import { caseIds } from "@/content/routes";

// Search and Open Graph description. Optional while Augusto writes it (a marked
// gap): content:check lists the pages without one, and it is never generated.
const description = z.string().min(1).optional();

// strictObject rejects unknown fields, so a misspelled key fails instead of
// being silently ignored.
export const caseFrontmatter = z.strictObject({
  id: z.enum(caseIds),
  order: z.number().int().positive(),
  title: z.string().min(1),
  context: z.string().min(1),
  year: z.number().int(),
  tags: z.array(z.string().min(1)).min(1),
  description,
});

export const aboutFrontmatter = z.strictObject({
  id: z.literal("about"),
  title: z.string().min(1),
  description,
});

export type CaseFrontmatter = z.infer<typeof caseFrontmatter>;
export type AboutFrontmatter = z.infer<typeof aboutFrontmatter>;
