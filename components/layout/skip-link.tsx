/** The id of <main>, the skip link's target. */
export const mainId = "main";

/** First focusable element: hidden until focused, it jumps past the header. */
export function SkipLink({ label }: { label: string }) {
  return (
    <a
      href={`#${mainId}`}
      className="sr-only bg-ink px-4 py-2.5 font-medium text-paper no-underline focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
    >
      {label}
    </a>
  );
}
