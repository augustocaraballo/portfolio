/**
 * Marks interface text that has not been written yet. The note says what the
 * text is for; it is never the text itself. Pending values render visibly so
 * gaps are easy to spot, and content:check (phase 4) warns about them.
 */
export const PENDING_PREFIX = "[PENDIENTE: ";

export function pending(note: string): string {
  return `${PENDING_PREFIX}${note}]`;
}

export function isPending(value: string): boolean {
  return value.startsWith(PENDING_PREFIX);
}
