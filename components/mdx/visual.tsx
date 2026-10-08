import type { ReactNode } from "react";

type VisualProps = {
  id: string;
  caption?: string;
  alt?: string;
  /** Production notes: never copy, never rendered in production. */
  children?: ReactNode;
};

/**
 * Provisional <Visual> (phase 2). The MDX files already use it, so it must
 * exist before the registry does. Phase 4 replaces it with Visual and
 * VisualFrame (docs/ARCHITECTURE.md, section 5).
 */
export function Visual({ id, caption, children }: VisualProps) {
  // Next inlines NODE_ENV at build time: in production this returns before
  // the notes, so they never reach the HTML.
  if (process.env.NODE_ENV !== "development") return null;

  // 16:9 is a minimum, not a crop: with visible overflow, aspect-ratio lets
  // the frame grow when the notes are longer than the box.
  // The label is a development aid, not site copy, so it is not in ui.ts.
  return (
    <figure
      data-visual-id={id}
      className="my-8 flex aspect-video w-full flex-col gap-4 rounded-lg border-2 border-dashed border-border bg-muted p-6 text-sm text-muted-foreground"
    >
      <p className="font-mono text-xs">
        Pieza pendiente · proporción por definir · {id}
      </p>
      <div className="space-y-2">{children}</div>
      {/* The caption is site copy, not a note: set apart in the text color. */}
      {caption && (
        <figcaption className="mt-auto border-t border-border pt-4 text-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
