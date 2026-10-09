/**
 * Moves keyboard focus to the #target of a header link once Next has
 * navigated there. The Next.js router scrolls to the hash but leaves focus
 * where it was on purpose ("This handler intentionally leaves focus
 * untouched", InnerScrollHandlerNew in
 * next/dist/client/components/layout-router.js, Next 16.3.8), so after
 * "Casos de estudio" a keyboard user would keep tabbing through the header.
 * A native anchor does move the starting point; delete this once Next does.
 *
 * Arrival is read from public state only: the URL is the link's, and the
 * target exists with tabindex="-1". Only one wait runs at a time.
 */

const timeoutMs = 3000;

let cancelWait: (() => void) | undefined;

/** Stops the pending wait, if any. Every header link click calls it. */
export function cancelArrival() {
  cancelWait?.();
  cancelWait = undefined;
}

const here = () => window.location.pathname + window.location.hash;

export function focusOnArrival(href: string) {
  cancelArrival();

  const url = new URL(href, window.location.href);
  const id = decodeURIComponent(url.hash.slice(1));
  if (!id) return;

  const destination = url.pathname + url.hash;
  const start = here();
  const startedAt = performance.now();
  let frame = 0;

  const check = () => {
    const now = here();
    const target = document.getElementById(id);
    if (now === destination && target?.getAttribute("tabindex") === "-1") {
      cancelWait = undefined;
      target.focus({ preventScroll: true });
      return;
    }
    // Any other navigation (another link, back) or a slow one cancels it.
    if (
      (now !== start && now !== destination) ||
      performance.now() - startedAt > timeoutMs
    ) {
      cancelWait = undefined;
      return;
    }
    frame = requestAnimationFrame(check);
  };

  frame = requestAnimationFrame(check);
  cancelWait = () => cancelAnimationFrame(frame);
}
