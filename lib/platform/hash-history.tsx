"use client";

import { useEffect } from "react";

/**
 * Keeps back/forward working after a native #anchor jump (the section index,
 * the skip link). The browser creates that history entry with a null state,
 * and the Next.js router ignores popstate events without state (onPopState in
 * next/dist/client/components/app-router.js, Next 16.3.8): going back to it
 * from another page changes the URL but leaves the other page on screen.
 *
 * Calling the native replaceState, which Next supports ("Native History API"
 * in its navigation guide), makes the router write its own state for the page
 * on screen into that entry. Nothing here reads or builds Next's private
 * state. Delete this component once Next handles state-less entries.
 */
export function HashHistory() {
  useEffect(() => {
    const adoptEntry = (event: HashChangeEvent) => {
      const from = new URL(event.oldURL);
      const to = new URL(event.newURL);
      const samePage =
        from.pathname === to.pathname && from.search === to.search;
      // Only a jump within the page, and never over a state Next wrote.
      if (samePage && window.history.state === null)
        window.history.replaceState(null, "", to.href);
    };

    window.addEventListener("hashchange", adoptEntry);
    return () => window.removeEventListener("hashchange", adoptEntry);
  }, []);

  return null;
}
