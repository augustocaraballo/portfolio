import { cn } from "@/lib/utils";

type LogoProps = { className?: string };

/**
 * The site's logo: a frame holding a landscape. The viewBox is the frame
 * itself (26.05 units of the 32-unit drawing), so the element's box is the
 * frame; the four rules that run out of its corners on hover are drawn
 * outside it (overflow visible) and move nothing around them.
 *
 * Fills: the sky (on-field-muted, light theme only), snow on the two peaks
 * (on-field), the hills (field) and the sun (mark). Strokes: currentColor,
 * set to the ink token. Every colour is a token, so one drawing follows the
 * theme. It is decorative: the link carries the name.
 *
 * The rules: each is drawn at its hover length and scaled down along its
 * own axis, from its centre (transform-box: fill-box), to end on the
 * frame's corners at rest. Hovering or focusing the link (.logo-link)
 * scales them back to 1: they grow, with no change of thickness
 * (globals.css, Logo).
 */
export function Logo({ className }: LogoProps) {
  return (
    <svg
      viewBox="2.97363 2.97363 26.05277 26.05277"
      overflow="visible"
      aria-hidden="true"
      className={cn("overflow-visible text-(--color-ink)", className)}
    >
      {/* The sky, light theme only: on the dark paper the ink strokes
          would vanish against it (1.3:1). */}
      <path
        className="fill-(--color-on-field-muted) dark:hidden"
        d="M3.50815 3.64581L28.6165 3.64581V25.5412L27.6497 22.0906L22.8996 17.5285L18.0364 22.0906L10.9373 15.5963L5.17968 21.0709L3.50815 25.5412V3.64581Z"
      />
      <g className="fill-(--color-on-field)">
        <path d="M22.2679 17.0928L24.7241 19.4355L24.1975 21.422H20.2724L19.2911 20.2254L22.2679 17.0928Z" />
        <path d="M10.9912 15.7014L14.0888 19.1226L13.0976 21.6041H9.17244L7.38512 19.1225L10.9912 15.7014Z" />
      </g>
      <path
        className="fill-(--color-field)"
        d="M3.50816 22.8074L7.80638 18.5539L7.90834 18.6471C9.63798 20.2272 12.2992 20.1863 13.9795 18.5539L17.4163 22.1471L19.5392 19.7809C20.9904 21.1451 23.2165 21.256 24.7961 20.0428L25.1372 19.7809L28.6165 22.8074V28.8262H3.50816V22.8074Z"
      />
      <path
        className="fill-(--color-mark)"
        d="M17.7124 10.5005C17.7124 9.03514 18.9003 7.84726 20.3656 7.84726C21.8309 7.84726 23.0188 9.03514 23.0188 10.5005C23.0188 11.9658 21.8309 13.1537 20.3656 13.1537C18.9003 13.1537 17.7124 11.9658 17.7124 10.5005Z"
      />
      <g fill="currentColor" fillRule="evenodd" clipRule="evenodd">
        <path d="M20.3047 7.25977C22.1018 7.25977 23.5585 8.71657 23.5586 10.5137C23.5586 12.3109 22.1019 13.7676 20.3047 13.7676C18.5077 13.7674 17.0508 12.3107 17.0508 10.5137C17.0509 8.71668 18.5077 7.25995 20.3047 7.25977ZM20.3047 8.25977C19.06 8.25995 18.0509 9.26897 18.0508 10.5137C18.0508 11.7585 19.0599 12.7674 20.3047 12.7676C21.5496 12.7676 22.5586 11.7586 22.5586 10.5137C22.5585 9.26885 21.5495 8.25977 20.3047 8.25977Z" />
        <path d="M3.97363 2.97363H28.0264H29.0264V3.97363V28.0264V29.0264H28.0264H3.97363H2.97363V28.0264V3.97363V2.97363H3.97363ZM4.03418 22.9072V27.8262H27.9668V22.9268L22.3528 17.7375L17.3447 22.8125L17.0205 22.5244L10.9668 16.1318L4.03418 22.9072ZM3.97363 21.5674L10.9355 14.7656L17.3613 21.4883L22.3567 16.425L28.0264 21.6611V3.97363H3.97363V21.5674Z" />
      </g>
      {/* The four rules, at their hover length: the frame's sides plus
          2.5244 units past each corner. */}
      <g fill="currentColor">
        <rect
          className="logo-rule logo-rule-x"
          x="0.44923"
          y="2.97363"
          width="31.10157"
          height="1"
        />
        <rect
          className="logo-rule logo-rule-x"
          x="0.44923"
          y="28.0264"
          width="31.10157"
          height="1"
        />
        <rect
          className="logo-rule logo-rule-y"
          x="2.97363"
          y="0.44923"
          width="1"
          height="31.10157"
        />
        <rect
          className="logo-rule logo-rule-y"
          x="28.0264"
          y="0.44923"
          width="1"
          height="31.10157"
        />
      </g>
    </svg>
  );
}
