"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import type { Locale } from "@/content/locales";
import { track } from "@/lib/platform/analytics";

/**
 * Where the confirmation appears: above the button (from its start, centred
 * or from its end) or beside it, before its start, centred on its line.
 */
type Placement = "above" | "above-center" | "above-end" | "beside-start";

type CopyEmailProps = {
  lang: Locale;
  email: string;
  /** Visible text ("Email"). */
  label: string;
  /** Accessible name; contains the visible text (WCAG 2.5.3). */
  actionLabel: string;
  /** Announced once the address is in the clipboard. */
  copiedLabel: string;
  /** Where the confirmation appears first, if it fits there. */
  placement?: Placement;
};

/**
 * Where the confirmation goes, in order, when its placement would bring it
 * closer to the screen's edge than it may be. The last one is kept even if
 * it does not fit.
 */
const fallbacks: Record<Placement, Placement[]> = {
  "beside-start": ["above-center", "above", "above-end"],
  "above-center": ["above", "above-end"],
  above: ["above-end"],
  "above-end": [],
};

/** Whether the box keeps its distance from both edges of the screen. */
function fits(box: HTMLElement): boolean {
  // The distance it keeps from the edge is a token (--spacing-inline), read
  // through scroll-margin-inline (globals.css), which resolves it to px.
  const edge = parseFloat(getComputedStyle(box).scrollMarginInlineStart);
  const { left, right } = box.getBoundingClientRect();
  return left >= edge && right <= document.documentElement.clientWidth - edge;
}

/** How long the confirmation stays on screen. */
const visibleMs = 2000;

// False on the server and during hydration, true afterwards.
const subscribe = () => () => {};
const useHydrated = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

/**
 * The email as an action: a button that copies the address and confirms it
 * in a box beside it. The confirmation is a status message in a polite live
 * region, not a tooltip. Without JavaScript, or if the clipboard refuses,
 * it falls back to mailto:.
 */
export function CopyEmail({
  lang,
  email,
  label,
  actionLabel,
  copiedLabel,
  placement = "above",
}: CopyEmailProps) {
  const hydrated = useHydrated();
  // Each copy is a new message: a new node is announced again, and the
  // timer starts over.
  const [copies, setCopies] = useState(0);
  const [open, setOpen] = useState(false);
  const confirmation = useRef<HTMLSpanElement>(null);
  const mailto = `mailto:${email}`;

  // Before it is painted, each shown confirmation tries its placement and
  // then its fallbacks, and stays at the first that keeps it off the
  // screen's edge. Set on the element, not in state: it only moves the box.
  useLayoutEffect(() => {
    const box = confirmation.current;
    if (!open || !box) return;
    for (const candidate of [placement, ...fallbacks[placement]]) {
      box.dataset.placement = candidate;
      if (fits(box)) break;
    }
  }, [open, copies, placement]);

  useEffect(() => {
    if (!open) return;
    const hide = window.setTimeout(() => setOpen(false), visibleMs);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(hide);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, copies]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // No clipboard (an insecure origin, a denied permission): mail instead.
      window.location.href = mailto;
      return;
    }
    track("contact_email", { lang });
    setCopies((count) => count + 1);
    setOpen(true);
  };

  return (
    <span className="relative inline-block">
      {hydrated ? (
        <button
          type="button"
          aria-label={actionLabel}
          onClick={copy}
          className="link-button"
        >
          {label}
        </button>
      ) : (
        <a href={mailto}>{label}</a>
      )}
      {/* In the page from the start, so the message is announced. */}
      <span
        ref={confirmation}
        aria-live="polite"
        className="action-confirmation"
        data-placement={placement}
      >
        {open && <span key={copies}>{copiedLabel}</span>}
      </span>
    </span>
  );
}
