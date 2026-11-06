import { cn } from "@/lib/utils";

type LogoProps = { className?: string };

/**
 * The site's logo (drawn on a 32 × 32 grid): a frame with corner marks
 * holding a landscape. The strokes are currentColor, set to the ink token,
 * always visible. Under them, fills that start hidden: snow on the peaks
 * (on-field, light in both themes), the sky (on-field-muted, light theme
 * only), the hills (field) and the sun (mark). The link that holds the
 * logo and the name shows them on hover and keyboard focus (.logo-link,
 * globals.css). Every colour is a token, so one drawing
 * follows the theme. It is decorative: the link carries the name.
 */
export function Logo({ className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={cn("text-(--color-ink)", className)}
    >
      {/* Snow: the gap between the sky's lower edge and the hills' ridge,
          drawn from both edges; the hills cover the rest of it. */}
      <g className="logo-fill fill-(--color-on-field)">
        <path d="M3.50815 25.5412L5.11311 21.0709L10.6414 15.5963L17.4578 22.0906L22.1273 17.5285L26.6895 21.0709L28.6165 25.5412V22.8074L25.1372 19.7809L24.7961 20.0428C23.2165 21.256 20.9903 21.1451 19.5392 19.7809L17.4163 22.1471L13.9795 18.5539C12.2992 20.1863 9.63798 20.2272 7.90834 18.6471L7.80638 18.5539L3.50815 22.8074Z" />
      </g>
      {/* The sky, light theme only: on the dark paper the ink strokes
          would vanish against it (1.3:1). */}
      <g className="logo-fill fill-(--color-on-field-muted) dark:hidden">
        <path d="M3.50815 3.64582H28.6165V25.5412L26.6895 21.0709L22.1273 17.5285L17.4578 22.0906L10.6414 15.5963L5.11311 21.0709L3.50815 25.5412V3.64582Z" />
      </g>
      <g className="logo-fill fill-(--color-field)">
        <path d="M3.50815 22.8074L7.80638 18.5539L7.90834 18.6471C9.63798 20.2272 12.2992 20.1863 13.9795 18.5539L17.4163 22.1471L19.5392 19.7809C20.9903 21.1451 23.2165 21.256 24.7961 20.0428L25.1372 19.7809L28.6165 22.8074V28.8262H3.50815V22.8074Z" />
      </g>
      <g className="logo-fill fill-(--color-mark)">
        <path d="M18.7124 10.5005C18.7124 9.03513 19.9003 7.84726 21.3656 7.84726C22.8309 7.84726 24.0188 9.03513 24.0188 10.5005C24.0188 11.9658 22.8309 13.1537 21.3656 13.1537C19.9003 13.1537 18.7124 11.9658 18.7124 10.5005Z" />
      </g>
      <g fill="currentColor" fillRule="evenodd" clipRule="evenodd">
        <path d="M21.3047 7.25977C23.1018 7.25977 24.5585 8.71657 24.5586 10.5137C24.5586 12.3109 23.1019 13.7676 21.3047 13.7676C19.5077 13.7674 18.0508 12.3107 18.0508 10.5137C18.0509 8.71668 19.5077 7.25995 21.3047 7.25977ZM21.3047 8.25977C20.06 8.25995 19.0509 9.26897 19.0508 10.5137C19.0508 11.7585 20.0599 12.7674 21.3047 12.7676C22.5496 12.7676 23.5586 11.7586 23.5586 10.5137C23.5585 9.26885 22.5495 8.25977 21.3047 8.25977Z" />
        <path d="M3.97363 2.97363H28.0264V0H29.0264V2.97363H32V3.97363H29.0264V28.0264H32V29.0264H29.0264V32H28.0264V29.0264H3.97363V32H2.97363V29.0264H0V28.0264H2.97363V3.97363H0V2.97363H2.97363V0H3.97363V2.97363ZM4.03418 22.9072V27.8262H27.9668V22.9268L22.0312 17.8447L17.3447 22.8125L17.0205 22.5244L10.9668 16.1318L4.03418 22.9072ZM3.97363 21.5674L10.6025 15.0918L10.9355 14.7656L17.3613 21.4883L22.0352 16.5322L28.0264 21.6611V3.97363H3.97363V21.5674Z" />
      </g>
    </svg>
  );
}
