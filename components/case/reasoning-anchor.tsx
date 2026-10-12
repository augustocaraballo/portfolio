"use client";

import { useEffect } from "react";

const summarySelector = 'details[name="reasoning"] > summary';

/**
 * Keeps an opened row of "Cómo lo pensé" where it was. Opening a row closes
 * the open one, and when that one sits above, everything below it moves up
 * by its height: this scrolls the page by that same distance, so the row
 * stays under the pointer. Renders nothing. Without JavaScript the accordion
 * works the same, only with that jump.
 */
export function ReasoningAnchor() {
  useEffect(() => {
    let summary: Element | null = null;
    let top = 0;

    // A click on a row's summary (the keyboard's Enter and Space click it
    // too): remember where the row is before the browser toggles it.
    const remember = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      summary = target?.closest(summarySelector) ?? null;
      if (summary) top = summary.getBoundingClientRect().top;
    };

    // The toggle event comes after the rows have changed: if the row that
    // was clicked opened and moved, scroll back by what it moved.
    const keep = (event: Event) => {
      const details = event.target;
      if (!summary || !(details instanceof HTMLDetailsElement)) return;
      if (details !== summary.parentElement || !details.open) return;
      const moved = summary.getBoundingClientRect().top - top;
      summary = null;
      if (moved !== 0) window.scrollBy({ top: moved, behavior: "instant" });
    };

    document.addEventListener("click", remember, true);
    // toggle does not bubble: listen while it goes down.
    document.addEventListener("toggle", keep, true);
    return () => {
      document.removeEventListener("click", remember, true);
      document.removeEventListener("toggle", keep, true);
    };
  }, []);

  return null;
}
