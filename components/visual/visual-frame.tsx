import type { ReactNode } from "react";
import type { Ratio } from "@/visuals/types";

type VisualFrameProps = {
  /** Without one (an undecided pending piece), 16:9 is reserved. */
  ratio?: Ratio;
  caption?: string;
  /** A pending block is an empty frame, decorative: hidden from screen readers. */
  pending?: boolean;
  /** The whole frame is hidden from screen readers (a card's cover). */
  decorative?: boolean;
  className?: string;
  children?: ReactNode;
};

/**
 * <figure> with its ratio reserved before the content arrives, so nothing
 * shifts on load. The caption sits outside the block and stays readable.
 * The ratio is a minimum: content taller than the box makes it grow.
 */
export function VisualFrame({
  ratio = "16/9",
  caption,
  pending,
  decorative,
  className,
  children,
}: VisualFrameProps) {
  return (
    <figure aria-hidden={decorative || undefined} className={className}>
      <div
        aria-hidden={pending || undefined}
        style={{ aspectRatio: ratio.replace("/", " / ") }}
        // Pending: the line without its colour, a hairline box with its
        // corner marks (globals.css).
        className={pending ? "piece-pending corner-marks" : undefined}
      >
        {children}
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
