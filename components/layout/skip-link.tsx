/** The id of <main>, the skip link's target. */
export const mainId = "main";

/** First focusable element: hidden until focused, it jumps past the header. */
export function SkipLink({ label }: { label: string }) {
  return (
    <a
      href={`#${mainId}`}
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-10 focus:bg-background focus:px-3 focus:py-2"
    >
      {label}
    </a>
  );
}
