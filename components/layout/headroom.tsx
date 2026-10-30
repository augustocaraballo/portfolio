"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "@/lib/platform/navigation";

/** How far the page must travel one way before the header follows. */
const travelNeeded = 12;

/**
 * The header's <header>, sticky at every width once it runs. Inside
 * `retractsWithin` (the cases, long reads) it slides away while the page
 * scrolls down and comes back as soon as it scrolls up; at the top of the
 * page, and while focus is inside it, it always shows. Everywhere else it
 * stays in view. Without JavaScript none of this runs: the header is what
 * the CSS alone makes of it (sticky from 1024 px, in the flow below).
 *
 * It also writes the header's height to --header-offset on <html>, for
 * scroll-padding-top: below 1024 px that height changes with the wrap.
 */
export function Headroom({
  retractsWithin,
  className,
  children,
}: {
  /** Path prefix of the pages where the header hides while reading down. */
  retractsWithin: string;
  className?: string;
  children: ReactNode;
}) {
  const header = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);
  const [hidden, setHidden] = useState(false);
  const retracts = usePathname().startsWith(retractsWithin);

  useEffect(() => {
    const element = header.current;
    if (!element) return;
    const root = document.documentElement;
    setActive(true);

    const resize = new ResizeObserver(() => {
      root.style.setProperty("--header-offset", `${element.offsetHeight}px`);
    });
    resize.observe(element);
    return () => {
      resize.disconnect();
      root.style.removeProperty("--header-offset");
    };
  }, []);

  useEffect(() => {
    const element = header.current;
    if (!element || !retracts) return;
    const root = document.documentElement;

    let focusInside = false;
    let last = window.scrollY;
    // Travel in the current direction, reset whenever it turns.
    let travel = 0;
    let frame = 0;

    function update() {
      frame = 0;
      // Clamped, so the elastic bounce at either end does not count.
      const bottom = root.scrollHeight - window.innerHeight;
      const y = Math.min(Math.max(window.scrollY, 0), bottom);
      const delta = y - last;
      last = y;
      if (y <= element!.offsetHeight) {
        travel = 0;
        setHidden(false);
        return;
      }
      if (delta === 0) return;
      if (Math.sign(delta) !== Math.sign(travel)) travel = 0;
      travel += delta;
      if (focusInside) return;
      if (travel > travelNeeded) setHidden(true);
      else if (travel < -travelNeeded) setHidden(false);
    }

    // At most once a frame, however often the browser reports a scroll.
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function onFocusIn() {
      focusInside = true;
      setHidden(false);
      // Focusing a link of the hidden header makes the browser scroll the
      // page to show it, which loses the reader's place. The header comes
      // back on its own, so the page goes back to where it was.
      if (window.scrollY !== last)
        window.scrollTo({ top: last, behavior: "instant" });
    }

    function onFocusOut(event: FocusEvent) {
      if (!element!.contains(event.relatedTarget as Node | null))
        focusInside = false;
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    element.addEventListener("focusin", onFocusIn);
    element.addEventListener("focusout", onFocusOut);
    return () => {
      window.removeEventListener("scroll", onScroll);
      element.removeEventListener("focusin", onFocusIn);
      element.removeEventListener("focusout", onFocusOut);
      cancelAnimationFrame(frame);
      // Leaving a case for a page where it stays, the header comes back.
      setHidden(false);
    };
  }, [retracts]);

  return (
    <header
      ref={header}
      className={className}
      data-headroom={active || undefined}
      data-hidden={hidden || undefined}
    >
      {children}
    </header>
  );
}
