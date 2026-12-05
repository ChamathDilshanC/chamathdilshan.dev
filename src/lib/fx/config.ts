/**
 * @file config.ts
 * @description Typed accessors for the generated effect data. The shared
 *              layout data (navigation / footer) is bundled statically; each
 *              route registers its own data at runtime through
 *              {@link setPageFxData}, so a page only ships the effect
 *              definitions it actually uses.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */

import variantsData from "@/data/component-variants.json";
import layoutData from "@/data/fx/layout.json";
import { BREAKPOINT_HASHES } from "./breakpoints";
import type { AppearDefinition, Breakpoint, ComponentVariants, ElementFx, FxData } from "./types";

const layout = layoutData as unknown as FxData;
const variants = variantsData as unknown as Record<string, ComponentVariants>;

/** Data of the route that is currently mounted (replaced on navigation). */
let page: FxData = { effects: {}, appear: {} };

/**
 * Registers the effect data of the route that is about to be initialised.
 * Replaces (not merges) the previous route's data so stale definitions can
 * never leak into another page.
 *
 * @param {FxData | undefined} data - The route's generated `src/data/fx/*.json` payload.
 * @returns {void}
 * @example
 * setPageFxData(homeFx);
 * initEffects(document, getBreakpoint(), prefersReducedMotion());
 */
export function setPageFxData(data: FxData | undefined): void {
  page = data ?? { effects: {}, appear: {} };
}

/**
 * Returns the effect bundle for an element key at a breakpoint.
 *
 * @param {string} key - Value of the element's `data-fx` attribute.
 * @param {Breakpoint} bp - Active breakpoint.
 * @returns {ElementFx | null} Effects, or `null` when the element is static at `bp`.
 * @example
 * const fx = getElementFx("framer-13yhu7d-container", "desktop");
 */
export function getElementFx(key: string, bp: Breakpoint): ElementFx | null {
  const entry = page.effects[key] ?? layout.effects[key];
  if (!entry) return null;
  if (bp !== "desktop" && bp in entry) return entry[bp] ?? null;
  return entry.default;
}

/**
 * Returns the load-time appear animation for an element at a breakpoint.
 *
 * A breakpoint explicitly set to `null` means "no animation there"; a missing
 * breakpoint falls back to `default`.
 *
 * @param {string} id - Value of `data-framer-appear-id`.
 * @param {Breakpoint} bp - Active breakpoint.
 * @returns {AppearDefinition | null} Definition or `null`.
 * @example
 * const def = getAppear("1x2y3z", "phone");
 */
export function getAppear(id: string, bp: Breakpoint): AppearDefinition | null {
  const entry = page.appear[id] ?? layout.appear[id];
  if (!entry) return null;
  for (const [hash, def] of Object.entries(entry)) {
    if (hash !== "default" && BREAKPOINT_HASHES[hash] === bp) return def;
  }
  return entry.default ?? null;
}

/**
 * Returns variant metadata for a smart component id (e.g. `framer-rUASS`).
 *
 * @param {string} component - Component class id.
 * @returns {ComponentVariants | undefined} Registry entry.
 * @example
 * const reg = getComponentVariants("framer-rUASS");
 */
export function getComponentVariants(component: string): ComponentVariants | undefined {
  return variants[component];
}
