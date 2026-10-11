import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import remarkFrontmatter from "remark-frontmatter";
import remarkGfm from "remark-gfm";
import { parse as parseYaml } from "yaml";
import { rehypeSectionIndex, type Section } from "./rehype-section-index";
import { rehypeTableLabels } from "./rehype-table-labels";
import { remarkResults } from "./remark-results";
import { remarkVisuals } from "./remark-visuals";

/** The component an MDX file compiles to. */
export type MDXContent = Awaited<ReturnType<typeof evaluate>>["default"];

// The YAML block between the two --- lines at the very start of the file.
const frontmatterBlock = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/;

/** Parses the frontmatter without compiling the body. Validation is the caller's. */
export function readFrontmatter(source: string): unknown {
  const match = frontmatterBlock.exec(source);
  if (!match)
    throw new Error("falta el frontmatter (el bloque --- del principio).");
  return parseYaml(match[1]);
}

export type Compiled = { Content: MDXContent; sections: Section[] };

/**
 * Compiles a whole MDX file into a component, plus its ## sections (with
 * firstOnTitle, the first one's id is left for the page's h1). The
 * frontmatter stays in the source so error line numbers match the file;
 * remark-frontmatter keeps it out of the output.
 */
export async function compileMdx(
  source: string,
  file: string,
  { firstOnTitle = false }: { firstOnTitle?: boolean } = {},
): Promise<Compiled> {
  const sections: Section[] = [];
  const { default: Content } = await evaluate(
    // The path makes compile errors name the file.
    { value: source, path: file },
    {
      ...runtime,
      // remarkVisuals goes last, on the full tree; it runs before rehype, so
      // the section index never sees the notes it removes in production.
      remarkPlugins: [
        remarkFrontmatter,
        remarkGfm,
        remarkResults,
        [remarkVisuals, { production: process.env.NODE_ENV === "production" }],
      ],
      rehypePlugins: [
        [rehypeSectionIndex, { sections, firstOnTitle }],
        rehypeTableLabels,
      ],
    },
  );
  return { Content, sections };
}
