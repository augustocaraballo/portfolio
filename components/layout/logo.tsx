type LogoProps = { className?: string };

/**
 * The site's logo, in two colours (drawn on a 32 × 32 grid): a square in the
 * colour field's blue, the same in both themes, inside a frame with corner
 * marks in currentColor, which takes the ink of the text around it and
 * follows the theme like the name. It is decorative: the link that holds it
 * carries the name. To change the logo, replace the paths.
 */
export function Logo({ className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path
        className="fill-(--color-field)"
        d="M5.81119 5.81119H26.1888V26.1888H5.81119V5.81119Z"
      />
      <path
        fillRule="evenodd"
        d="M3.97363 2.97363H28.0264V0H29.0264V2.97363H32V3.97363H29.0264V28.0264H32V29.0264H29.0264V32H28.0264V29.0264H3.97363V32H2.97363V29.0264H0V28.0264H2.97363V3.97363H0V2.97363H2.97363V0H3.97363V2.97363ZM3.97363 28.0264H28.0264V3.97363H3.97363V28.0264Z"
      />
    </svg>
  );
}
