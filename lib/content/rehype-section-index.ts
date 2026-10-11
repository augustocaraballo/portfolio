import type { Element, Nodes, Root } from "hast";
import { visit } from "unist-util-visit";

export type Section = { id: string; text: string };

const headings = new Set(["h2", "h3", "h4", "h5", "h6"]);

function textOf(node: Nodes): string {
  if (node.type === "text") return node.value;
  if ("children" in node) return node.children.map(textOf).join("");
  return "";
}

/**
 * Lowercase, without accents or diacritics, words joined by "-": a link to a
 * section stays readable when shared ("#donde-estaba", not "#d%C3%B3nde").
 */
export function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

type Options = {
  sections: Section[];
  /**
   * The first section starts at the page's title (a case's summary): its
   * id goes to the h1, which the page renders, and its ## gets none.
   */
  firstOnTitle?: boolean;
};

/**
 * Gives every heading an id and collects the ## (h2) into `sections`, the
 * source of the section index. Repeated ids get -1, -2… like GitHub's.
 */
export function rehypeSectionIndex({ sections, firstOnTitle }: Options) {
  return (tree: Root) => {
    const used = new Map<string, number>();

    visit(tree, "element", (node: Element) => {
      if (!headings.has(node.tagName)) return;

      const text = textOf(node).trim();
      const base = slugify(text) || "section";
      const count = used.get(base) ?? 0;
      used.set(base, count + 1);
      const id = count === 0 ? base : `${base}-${count}`;

      const titled = firstOnTitle && node.tagName === "h2" && !sections.length;
      if (!titled) node.properties.id = id;
      if (node.tagName === "h2") sections.push({ id, text });
    });
  };
}
