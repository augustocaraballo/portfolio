"use client";

import { RotateCcw } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { ImageSet } from "@/lib/platform/image";
import { cn } from "@/lib/utils";

type VisualVideoProps = {
  mp4: string;
  webm?: string;
  /** Shown under the video until its first frame, and with reduced motion. */
  poster: ImageSet;
  /** The MDX alt, as the video's accessible name. None when decorative. */
  label?: string;
  /**
   * Longer than 5 s: it carries a pause button (WCAG 2.2.2) and a restart
   * button, and a click on the video itself pauses or plays it.
   */
  pausable: boolean;
  pauseLabel: string;
  playLabel: string;
  restartLabel: string;
};

/**
 * What the visitor chose for each video during this visit, by its URL. In
 * memory only: it lasts across pages until a reload, never in storage. A
 * paused video stays paused when it leaves the screen and comes back.
 */
const choices = new Map<string, "paused" | "playing">();

const reducedMotion = "(prefers-reduced-motion: reduce)";
const subscribe = (onChange: () => void) => {
  const query = window.matchMedia(reducedMotion);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
const useReducedMotion = () =>
  useSyncExternalStore(
    subscribe,
    () => window.matchMedia(reducedMotion).matches,
    () => false,
  );

// Every 5 % of the video, so the observer reports as it scrolls in and out.
const thresholds = Array.from({ length: 21 }, (_, step) => step / 20);

/**
 * A body video (docs/ARCHITECTURE.md, section 9): muted, looping, loaded
 * from a screen away. The poster is an <img> under the video, not its
 * poster attribute: phones drop that one as soon as play() is called, before
 * there is a frame to show, and the page flashed through the gap. Here the
 * video fades in over the poster once it has painted a frame. It plays while at least half of it is on
 * screen (half the window, for a video taller than it) and pauses when it
 * leaves. With reduced motion it never starts on its own: the poster stays,
 * with a button to play it.
 */
export function VisualVideo({
  mp4,
  webm,
  poster,
  label,
  pausable,
  pauseLabel,
  playLabel,
  restartLabel,
}: VisualVideoProps) {
  const video = useRef<HTMLVideoElement>(null);
  const motionReduced = useReducedMotion();
  const [onScreen, setOnScreen] = useState(false);
  const [choice, setChoice] = useState(() => choices.get(mp4));
  const [playing, setPlaying] = useState(false);
  // The browser refused to start it (autoplay blocked, power saving).
  const [refused, setRefused] = useState(false);
  // Has painted at least one frame: it can cover the poster.
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const viewport = entry.rootBounds?.height ?? window.innerHeight;
        const needed = Math.min(entry.boundingClientRect.height, viewport) / 2;
        setOnScreen(
          entry.isIntersecting && entry.intersectionRect.height >= needed,
        );
      },
      { threshold: thresholds },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // A screen away it starts to load, so it is ready when it arrives. Never
  // with reduced motion: there it only loads if the visitor plays it.
  useEffect(() => {
    const element = video.current;
    if (!element || motionReduced) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.preload = "auto";
        observer.disconnect();
      },
      { rootMargin: "100% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [motionReduced]);

  const shouldPlay =
    onScreen &&
    (choice === "playing" || (choice === undefined && !motionReduced));

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    if (shouldPlay) element.play().catch(() => setRefused(true));
    else element.pause();
  }, [shouldPlay]);

  // "playing" can fire before the first frame is on screen; the frame
  // callback cannot. Browsers without it fall back to the event.
  function onPlaying() {
    const element = video.current;
    if (!element || shown) return;
    if ("requestVideoFrameCallback" in element)
      element.requestVideoFrameCallback(() => setShown(true));
    else setShown(true);
  }

  function toggle() {
    const next = playing ? "paused" : "playing";
    choices.set(mp4, next);
    setChoice(next);
    setRefused(false);
    // Called from the click itself, so the browser counts it as the
    // visitor's gesture and lets it play.
    if (next === "playing") video.current?.play().catch(() => setRefused(true));
    else video.current?.pause();
  }

  // From the start and playing, whatever it was doing; it keeps looping.
  // An explicit choice, so it plays with reduced motion too.
  function restart() {
    const element = video.current;
    if (!element) return;
    choices.set(mp4, "playing");
    setChoice("playing");
    setRefused(false);
    element.currentTime = 0;
    element.play().catch(() => setRefused(true));
  }

  // Without one of these, a video that does not move has no way to start.
  const hasButton = pausable || motionReduced || refused;
  // A click or tap on the video does what the pause button does: for mouse
  // and finger only. The buttons stay the control for keyboard and screen
  // readers, so the video takes no focus, no role and no name of its own.
  // The buttons are its siblings, not its children, so a click on one never
  // reaches the video.
  const tappable = pausable && !motionReduced;

  return (
    <div className="body-video" data-video={shown ? "shown" : undefined}>
      {/* The video carries the name; the poster only fills the wait. */}
      {/* eslint-disable-next-line @next/next/no-img-element -- its srcset
          already comes from next/image (lib/platform/image.tsx). */}
      <img
        src={poster.src}
        srcSet={poster.srcSet}
        sizes={poster.sizes}
        width={poster.width}
        height={poster.height}
        alt=""
        loading="lazy"
        decoding="async"
      />
      <video
        ref={video}
        aria-label={label}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPlaying={onPlaying}
        onPause={() => setPlaying(false)}
        onClick={tappable ? toggle : undefined}
        className={cn(tappable && "cursor-pointer")}
      >
        {webm && <source src={webm} type="video/webm" />}
        <source src={mp4} type="video/mp4" />
      </video>
      {hasButton && (
        // Restart first, so Tab goes left to right: restart, then pause.
        <div className="video-controls">
          {pausable && (
            <button
              type="button"
              className="video-control"
              aria-label={restartLabel}
              onClick={restart}
            >
              <RotateCcw
                size={16}
                strokeWidth={1.5}
                absoluteStrokeWidth
                aria-hidden="true"
              />
            </button>
          )}
          <button
            type="button"
            className="video-control"
            aria-label={playing ? pauseLabel : playLabel}
            onClick={toggle}
          >
            <svg
              viewBox="0 0 16 16"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              {playing ? (
                <path d="M5.5 3v10M10.5 3v10" />
              ) : (
                <path d="M4.5 2.75v10.5L13 8z" strokeLinejoin="round" />
              )}
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
