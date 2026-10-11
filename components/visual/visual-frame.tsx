import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { Ratio } from "@/visuals/types";

const cssRatio = (ratio: Ratio) => ratio.replace("/", " / ");

type VisualFrameProps = {
  /** Without one (an undecided pending piece), 16:9 is reserved. */
  ratio?: Ratio;
  /** Another ratio below 768 px; `ratio` holds from 768 px (globals.css). */
  mobileRatio?: Ratio;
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
 * The ratio is a minimum: content taller than the box makes it grow. With a
 * mobileRatio, both go to CSS as variables and a media query picks one.
 */
export function VisualFrame({
  ratio = "16/9",
  mobileRatio,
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
        style={
          mobileRatio
            ? ({
                "--frame-ratio": cssRatio(ratio),
                "--frame-ratio-mobile": cssRatio(mobileRatio),
              } as CSSProperties)
            : { aspectRatio: cssRatio(ratio) }
        }
        // Pending: the line without its colour, a hairline box with its
        // corner marks (globals.css).
        className={
          cn(
            mobileRatio && "frame-ratio-responsive",
            pending && "piece-pending corner-marks",
          ) || undefined
        }
      >
        {children}
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
