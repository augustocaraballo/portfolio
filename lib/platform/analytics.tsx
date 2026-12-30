import Script from "next/script";
import type { Locale } from "@/content/locales";

// The only place that knows Umami (docs/ARCHITECTURE.md, section 9). Umami
// adds the page to every event on its own; the language travels with it.

type EventName = "contact_email" | "contact_linkedin" | "cv_download";
type EventProps = { lang: Locale };

declare global {
  interface Window {
    umami?: { track: (event: string, data?: Record<string, string>) => void };
  }
}

// Only the production environment has it, so nothing else is counted.
const websiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;

/** Umami's script: it counts the visits and the elements with trackAttrs. */
export function Analytics() {
  if (!websiteId) return null;
  return (
    <Script
      src="https://cloud.umami.is/script.js"
      data-website-id={websiteId}
      strategy="afterInteractive"
    />
  );
}

/** Attributes that make Umami count a click on a link, with no JavaScript of ours. */
export function trackAttrs(event: EventName, { lang }: EventProps) {
  return { "data-umami-event": event, "data-umami-event-lang": lang };
}

/** For client code: an event that is not a click, such as a finished copy. */
export function track(event: EventName, props: EventProps): void {
  window.umami?.track(event, props);
}
