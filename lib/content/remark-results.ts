import type { Nodes, Root, RootContent } from "mdast";
import { SKIP, visit } from "unist-util-visit";

/**
 * The value every block of a results section carries as data-section, for
 * globals.css. It names what the section is, not its heading, so the style
 * holds in any language and whatever the heading says.
 */
const resultsSection = "results";

/**
 * <Results> in the MDX marks where the results section starts and ends.
 * It is unwrapped here: its blocks become the body's own children again (the
 * case's grid and the section index need the ## as a direct child), each one
 * tagged with data-section="results". Temporary until the Results component
 * (docs/ARCHITECTURE.md, MDX components) renders the section itself.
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

      const blocks = node.children as RootContent[];
      for (const block of blocks) {
        block.data = {
          ...block.data,
          hProperties: {
            ...block.data?.hProperties,
            dataSection: resultsSection,
          },
        };
      }
      parent.children.splice(index, 1, ...(blocks as typeof parent.children));
      // Visit the unwrapped blocks too: they now sit at this index.
      return [SKIP, index];
    });
  };
}
