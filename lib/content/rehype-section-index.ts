import type { Element, Nodes, Root } from "hast";
import { visit } from "unist-util-visit";

/** A ## of the case; `part` is the <Part> it belongs to, if any. */
export type Section = {
  id: string;
  text: string;
  part?: { id: string; label: string };
};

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

type Options = { sections: Section[] };

/** The part a heading's parent stands for (remarkPart), if it is one. */
function partOf(parent: Nodes | undefined): Section["part"] {
  if (parent?.type !== "element" || !("dataPart" in parent.properties)) return;
  const label = parent.children.find(
    (child): child is Element =>
      child.type === "element" && child.properties.id !== undefined,
  );
  if (!label) return;
  return { id: String(label.properties.id), label: textOf(label).trim() };
}

/**
 * Gives every heading an id and collects the ## (h2) into `sections`, the
 * source of the section index, each with the part it belongs to. Repeated
 * ids get -1, -2… like GitHub's.
 */
export function rehypeSectionIndex({ sections }: Options) {
  return (tree: Root) => {
    const used = new Map<string, number>();

    visit(tree, "element", (node: Element, _index, parent) => {
      if (!headings.has(node.tagName)) return;

      const text = textOf(node).trim();
      const base = slugify(text) || "section";
      const count = used.get(base) ?? 0;
      used.set(base, count + 1);
      const id = count === 0 ? base : `${base}-${count}`;

      node.properties.id = id;
      if (node.tagName === "h2") {
        const part = partOf(parent);
        sections.push(part ? { id, text, part } : { id, text });
      }
    });
  };
}
