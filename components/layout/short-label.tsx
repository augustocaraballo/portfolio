type ShortLabelProps = {
  /** Shown on a phone, where the header row is short. */
  short: string;
  /** Shown from 700 px; the accessible name at every width. */
  full: string;
};

/**
 * A header label that shortens on a phone (.short-label in globals.css).
 * The short text is hidden from screen readers and the full one only from
 * sight, so the accessible name is always the full label. The short one
 * must be how the full one starts, so voice control finds it (WCAG 2.5.3).
 */
export function ShortLabel({ short, full }: ShortLabelProps) {
  if (short === full) return full;
  return (
    <>
      <span aria-hidden="true" className="short-label">
        {short}
      </span>
      <span className="full-label">{full}</span>
    </>
  );
}
