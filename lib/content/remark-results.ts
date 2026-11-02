import type { Nodes, Root, RootContent } from "mdast";
import { SKIP, visit } from "unist-util-visit";

/**
 * The value every block of a results section carries as data-section, for
 * globals.css. It names what the section is, not its heading, so the style
 * holds in any language and whatever the heading says.
 */
const resultsSection = "results";

type Block = RootContent;

/** An mdast node that remark-rehype turns into the element named by hName. */
const element = (
  hName: string,
  hProperties: Record<string, unknown>,
  children: Block[],
) =>
  ({
    type: "resultsElement",
    data: { hName, hProperties },
    children,
  }) as unknown as Block;

const tag = (block: Block): Block => {
  block.data = {
    ...block.data,
    hProperties: {
      ...block.data?.hProperties,
      dataSection: resultsSection,
    },
  };
  return block;
};

const isLabel = (block: Block) => block.type === "heading" && block.depth === 3;

/**
 * Each ### and the blocks up to the next one are one row: a <div> that
 * holds the label and its text, so the CSS can set them side by side.
 * Anything before the first ### (the ##) stays as it is.
 */
function rows(blocks: Block[]): Block[] {
  const out: Block[] = [];
  let row: Block[] | undefined;
  for (const block of blocks) {
    if (isLabel(block)) {
      row = [block];
      out.push(tag(element("div", { className: ["result-row"] }, row)));
    } else if (row) {
      row.push(block);
    } else {
      out.push(tag(block));
    }
  }
  return out;
}

/**
 * <Results> in the MDX marks where the results section starts and ends.
 * It is unwrapped here: its blocks become the body's own children again (the
 * case's grid and the section index need the ## as a direct child), each one
 * tagged with data-section="results", and each ### with its text grouped in
 * a row. Temporary until the Results component (docs/ARCHITECTURE.md, MDX
 * components) renders the section itself.
 */
export function remarkResults() {
  return (tree: Root) => {
    visit(tree, (node: Nodes, index, parent) => {
      if (
        node.type !== "mdxJsxFlowElement" ||
        node.name !== "Results" ||
        !parent ||
        index === undefined
      )
        return;

      const blocks = rows(node.children as Block[]);
      parent.children.splice(index, 1, ...(blocks as typeof parent.children));
      // Visit the unwrapped blocks too: they now sit at this index.
      return [SKIP, index];
    });
  };
}
