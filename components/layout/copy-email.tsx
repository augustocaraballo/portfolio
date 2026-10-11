"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

type CopyEmailProps = {
  email: string;
  /** Visible text ("Email"). */
  label: string;
  /** Accessible name; contains the visible text (WCAG 2.5.3). */
  actionLabel: string;
  /** Announced once the address is in the clipboard. */
  copiedLabel: string;
  /** Where the confirmation appears: above the button, from its start or centred. */
  placement?: "above" | "above-center";
};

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
  const mailto = `mailto:${email}`;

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
        aria-live="polite"
        className="action-confirmation"
        data-placement={placement}
      >
        {open && <span key={copies}>{copiedLabel}</span>}
      </span>
    </span>
  );
}
