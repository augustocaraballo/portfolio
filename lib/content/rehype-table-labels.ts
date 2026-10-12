import type { Element, Nodes, Root } from "hast";
import { visit } from "unist-util-visit";

const isElement = (node: Nodes, tag?: string): node is Element =>
  node.type === "element" && (!tag || node.tagName === tag);

function textOf(node: Nodes): string {
  if (node.type === "text") return node.value;
  if ("children" in node) return node.children.map(textOf).join("");
  return "";
}

const rowsOf = (section: Element) =>
  section.children.filter((child) => isElement(child, "tr"));

const cellsOf = (row: Element) =>
  row.children.filter(
    (child): child is Element =>
      isElement(child, "th") || isElement(child, "td"),
  );

/**
 * Labels every cell with what it is, so that on narrow screens a table can
 * stack into label/value pairs (CSS reads data-label) without losing either
 * its labels or its table semantics: each td gets data-label from its
 * column's th. The text never changes.
 *
 * Explicit roles keep screen readers announcing a table even when CSS changes
 * its display, which otherwise drops the semantics in some browsers.
 */
export function rehypeTableLabels() {
  return (tree: Root) => {
    visit(tree, "element", (table: Element) => {
      if (table.tagName !== "table") return;
      const head = table.children.find((child) => isElement(child, "thead"));
      const body = table.children.find((child) => isElement(child, "tbody"));
      if (!head || !isElement(head) || !body || !isElement(body)) return;

      table.properties.role = "table";
      table.properties.dataLabels = "columns";
      const labels = rowsOf(head)
        .flatMap(cellsOf)
        .map((cell) => textOf(cell).trim());
      head.properties.role = "rowgroup";
      body.properties.role = "rowgroup";
      for (const row of [...rowsOf(head), ...rowsOf(body)]) {
        row.properties.role = "row";
      }
      for (const cell of rowsOf(head).flatMap(cellsOf)) {
        cell.properties.role = "columnheader";
      }
      for (const row of rowsOf(body)) {
        cellsOf(row).forEach((cell, index) => {
          cell.properties.role = "cell";
          if (labels[index]) cell.properties.dataLabel = labels[index];
        });
      }
    });
  };
}
