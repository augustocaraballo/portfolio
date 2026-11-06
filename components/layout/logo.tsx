import { cn } from "@/lib/utils";

type LogoProps = { className?: string };

/**
 * The site's logo, in one colour (drawn on a 32 × 32 grid): a frame with
 * corner marks holding a landscape, a sun and two hills. It is painted in
 * currentColor and sets that colour to the ink token, so it follows the
 * theme with a single drawing. It is decorative: the link that holds it
 * carries the name. To change the logo, replace the paths.
 */
export function Logo({ className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={cn("text-(--color-ink)", className)}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M21.3047 7.25977C23.1018 7.25977 24.5585 8.71657 24.5586 10.5137C24.5586 12.3109 23.1019 13.7676 21.3047 13.7676C19.5077 13.7674 18.0508 12.3107 18.0508 10.5137C18.0509 8.71668 19.5077 7.25995 21.3047 7.25977ZM21.3047 8.25977C20.06 8.25995 19.0509 9.26897 19.0508 10.5137C19.0508 11.7585 20.0599 12.7674 21.3047 12.7676C22.5496 12.7676 23.5586 11.7586 23.5586 10.5137C23.5585 9.26885 22.5495 8.25977 21.3047 8.25977Z"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M3.97363 2.97363H28.0264V0H29.0264V2.97363H32V3.97363H29.0264V28.0264H32V29.0264H29.0264V32H28.0264V29.0264H3.97363V32H2.97363V29.0264H0V28.0264H2.97363V3.97363H0V2.97363H2.97363V0H3.97363V2.97363ZM4.03418 22.9072V27.8262H27.9668V22.9268L22.0312 17.8447L17.3447 21.8125L17.0205 21.5244L10.9668 16.1318L4.03418 22.9072ZM3.97363 21.5674L10.6025 15.0918L10.9355 14.7656L17.3613 20.4883L21.71 16.8066L22.0352 16.5322L28.0264 21.6611V3.97363H3.97363V21.5674Z"
      />
    </svg>
  );
}
