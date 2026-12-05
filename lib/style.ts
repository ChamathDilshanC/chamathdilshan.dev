/**
 * @file style.ts
 * @description Typed helper for inline CSS custom properties, which React's
 * CSSProperties type does not model (e.g. `--i`, `--p`, `--enter-delay`).
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-03
 */
import type { CSSProperties } from "react";

/** Inline style object of CSS custom properties: `vars({ "--i": 2 })`. */
export function vars(values: Record<`--${string}`, string | number>): CSSProperties {
  return values as CSSProperties;
}
