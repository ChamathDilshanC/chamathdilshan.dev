/**
 * @file useActiveBreakpoint.ts
 * @description React hook returning the breakpoint layout that matches the
 *              viewport, or null while hydrating server-rendered markup.
 * @author ChamathDilshanC
 * @created 2026-12-05
 * @lastModified 2026-12-05
 */

import { useSyncExternalStore } from "react";
import { getBreakpoint, onBreakpointChange } from "@/lib/fx/breakpoints";
import type { Breakpoint } from "@/lib/fx/types";

/** Subscribes React to breakpoint changes (rotation, window resize). */
const subscribe = (onChange: () => void): (() => void) => onBreakpointChange(onChange);

/** The server can't know the viewport: it renders every layout. */
const serverSnapshot = (): null => null;

/**
 * The breakpoint whose layout is on screen.
 *
 * State: none of its own; reads `matchMedia` through useSyncExternalStore.
 * Side effects: listens to the three breakpoint media queries while mounted.
 * While hydrating it returns null (matching the server, which rendered every
 * layout), then the current breakpoint right after hydration. Components
 * mounted later, as on a client-side navigation, get the breakpoint at once.
 *
 * @returns The active breakpoint, or null while hydrating.
 * @example const bp = useActiveBreakpoint(); // "phone" on a 390px screen
 */
export function useActiveBreakpoint(): Breakpoint | null {
  return useSyncExternalStore(subscribe, getBreakpoint, serverSnapshot);
}
