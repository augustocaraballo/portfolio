"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import type { ImageSet } from "@/lib/platform/image";

type CoverVideoProps = {
  /**
   * The light poster and, for a cover with a video per theme, the dark one.
   * `still` and `stillDark` are the cover's stills when they are not the
   * posters: shown instead of them with reduced motion or without
   * JavaScript, each in its theme.
   */
  poster: {
    light: ImageSet;
    dark?: ImageSet;
    still?: ImageSet;
    stillDark?: ImageSet;
  };
  mp4: { light: string; dark?: string };
  /** Seconds where the poster was taken: the video starts there. */
  posterTime: number;
  /** A CSS colour: the block under the poster while it loads. */
  placeholder: string;
  /** The cover's alt, on the poster. None inside a card (decorative). */
  label?: string;
  /**
   * The case page's cover: at the top, so its poster loads first and its
   * video right after the page. Without it (the home's index), the video
   * loads when the card comes near the screen.
   */
  eager?: boolean;
};

// ---------------------------------------------------------------------
// Media queries, read without a flash: the server assumes light and
// motion, and the browser corrects it before anything plays.

const subscribeTo = (query: string) => (onChange: () => void) => {
  const list = window.matchMedia(query);
  list.addEventListener("change", onChange);
  return () => list.removeEventListener("change", onChange);
};
const darkQuery = "(prefers-color-scheme: dark)";
// Where the cover never moves: the still stands in for the poster there.
const stillQuery = "(prefers-reduced-motion: reduce), (scripting: none)";
// The same, in the dark theme: each branch of the list adds the theme.
const stillDarkQuery =
  "(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark), (scripting: none) and (prefers-color-scheme: dark)";
const reducedQuery = "(prefers-reduced-motion: reduce)";
const subscribeDark = subscribeTo(darkQuery);
const subscribeReduced = subscribeTo(reducedQuery);
const useMatches = (
  subscribe: (onChange: () => void) => () => void,
  query: string,
) =>
  useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );

// ---------------------------------------------------------------------
// One cover moves at a time: of the covers on screen, the one that shows
// the most of itself. Shared by every CoverVideo on the page.

const onScreen = new Map<string, number>();
const listeners = new Set<() => void>();

function leader(): string | undefined {
  let best: string | undefined;
  let most = 0;
  for (const [id, shown] of onScreen) {
    if (shown > most) [best, most] = [id, shown];
  }
  return best;
}
function report(id: string, shown: number) {
  if (shown > 0) onScreen.set(id, shown);
  else onScreen.delete(id);
  for (const listener of listeners) listener();
}
const subscribeLeader = (onChange: () => void) => {
  listeners.add(onChange);
  return () => listeners.delete(onChange);
};

// Every 5 % of the cover, so the observer reports as it scrolls.
const thresholds = Array.from({ length: 21 }, (_, step) => step / 20);

/**
 * A case's cover in video (docs/ARCHITECTURE.md, section 5, Portadas):
 * three layers in one box. The placeholder colour; the poster, a <picture>
 * that picks the theme's file by itself, with no script and no flash; and
 * the video, which fades in once it stands on the poster's frame. Muted,
 * looping, with no pause button (DECISIONS.md, 2026-11-05). It plays while
 * at least half of it is on screen (half the window, if taller), and only
 * the most visible cover plays. With reduced motion, or without
 * JavaScript, the theme's still (or its poster, when they are the same)
 * stays and the video never loads.
 */
export function CoverVideo({
  poster,
  mp4,
  posterTime,
  placeholder,
  label,
  eager = false,
}: CoverVideoProps) {
  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  const dark = useMatches(subscribeDark, darkQuery);
  const motionReduced = useMatches(subscribeReduced, reducedQuery);
  const src = dark && mp4.dark ? mp4.dark : mp4.light;

  const [posterShown, setPosterShown] = useState(false);
  const [near, setNear] = useState(eager);
  // Loaded and standing on the poster's frame, ready to play.
  const [ready, setReady] = useState<string | null>(null);
  // Has played at least one frame: it can cover the poster.
  const [shown, setShown] = useState<string | null>(null);
  const leading = useSyncExternalStore(
    subscribeLeader,
    () => leader() === id,
    () => false,
  );

  // A poster that loaded before hydration fires no onLoad.
  useEffect(() => {
    if (image.current?.complete && image.current.naturalWidth > 0)
      setPosterShown(true);
  }, []);

  // Near: a screen ahead, to start loading. On screen: half of it shows.
  useEffect(() => {
    const element = box.current;
    if (!element) return;
    const nearby = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setNear(true),
      { rootMargin: "100% 0px" },
    );
    const visible = new IntersectionObserver(
      ([entry]) => {
        const viewport = entry.rootBounds?.height ?? window.innerHeight;
        const needed = Math.min(entry.boundingClientRect.height, viewport) / 2;
        const seen = entry.intersectionRect.height;
        report(id, entry.isIntersecting && seen >= needed ? seen : 0);
      },
      { threshold: thresholds },
    );
    if (!eager) nearby.observe(element);
    visible.observe(element);
    return () => {
      nearby.disconnect();
      visible.disconnect();
      report(id, 0);
    };
  }, [id, eager]);

  // Load the theme's file only, and stand it on the poster's frame. A
  // change of theme loads the other file the same way. The queries are
  // read here, not from state: right after hydration the state still holds
  // the server's guess (light, motion), and acting on it would download a
  // file the visitor never sees.
  useEffect(() => {
    const element = video.current;
    if (!element || !near) return;
    if (window.matchMedia(reducedQuery).matches) return;
    const src =
      mp4.dark && window.matchMedia(darkQuery).matches ? mp4.dark : mp4.light;
    const onMetadata = () => {
      if (posterTime > 0) element.currentTime = posterTime;
    };
    const onReady = () => setReady(src);
    const readyEvent = posterTime > 0 ? "seeked" : "loadeddata";
    element.addEventListener("loadedmetadata", onMetadata, { once: true });
    element.addEventListener(readyEvent, onReady, { once: true });
    element.src = src;
    element.preload = "auto";
    element.load();
    return () => {
      element.removeEventListener("loadedmetadata", onMetadata);
      element.removeEventListener(readyEvent, onReady);
    };
    // dark and motionReduced only re-run it when a query changes.
  }, [near, motionReduced, dark, mp4.light, mp4.dark, posterTime]);

  const play = ready === src && leading && !motionReduced;
  useEffect(() => {
    const element = video.current;
    if (!element) return;
    // A refused autoplay (power saving) leaves the poster: nothing to do.
    if (play) element.play().catch(() => {});
    else element.pause();
  }, [play]);

  const videoShown = shown === src && !motionReduced;

  return (
    <div
      ref={box}
      className="cover-media"
      style={{ backgroundColor: placeholder }}
      data-poster={posterShown ? "shown" : undefined}
      data-video={videoShown ? "shown" : undefined}
    >
      <picture className="cover-media-poster">
        {/* The stills first, so they win: the browser takes the first
            source that matches, before painting, and downloads only the
            image it shows. The dark still goes before the light one,
            whose query also matches in the dark theme. */}
        {poster.stillDark && (
          <source
            media={stillDarkQuery}
            srcSet={poster.stillDark.srcSet ?? poster.stillDark.src}
            sizes={poster.stillDark.sizes}
            width={poster.stillDark.width}
            height={poster.stillDark.height}
          />
        )}
        {poster.still && (
          <source
            media={stillQuery}
            srcSet={poster.still.srcSet ?? poster.still.src}
            sizes={poster.still.sizes}
            width={poster.still.width}
            height={poster.still.height}
          />
        )}
        {poster.dark && (
          <source
            media={darkQuery}
            srcSet={poster.dark.srcSet ?? poster.dark.src}
            sizes={poster.dark.sizes}
            width={poster.dark.width}
            height={poster.dark.height}
          />
        )}
        {/* The poster carries the cover's name; the video repeats it. */}
        <img
          ref={image}
          src={poster.light.src}
          srcSet={poster.light.srcSet}
          sizes={poster.light.sizes}
          width={poster.light.width}
          height={poster.light.height}
          alt={label ?? ""}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
          decoding="async"
          onLoad={() => setPosterShown(true)}
        />
      </picture>
      <div className="cover-media-video">
        <video
          ref={video}
          aria-hidden="true"
          tabIndex={-1}
          muted
          loop
          playsInline
          preload="none"
          onPlaying={() => setShown(src)}
        />
      </div>
    </div>
  );
}
