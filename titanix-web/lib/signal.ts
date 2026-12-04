/*
 * The background field (components/motion/SignalField.tsx) is monochrome and
 * reads its own state (pointer, scroll, #showreel), so nothing needs to be
 * shared with it any more. `setTint` stays as a no-op for callers that still
 * import it; remove it once none do.
 */

/** @deprecated The field no longer takes a tint. No-op. */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function setTint(_hex: string | null) {}
