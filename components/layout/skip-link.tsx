/** The id of <main>, the skip link's target. */
export const mainId = "main";

/** First focusable element: hidden until focused, it jumps past the header. */
export function SkipLink({ label }: { label: string }) {
  return (
    <a href={`#${mainId}`} className="sr-only focus:not-sr-only">
      {label}
    </a>
  );
}
