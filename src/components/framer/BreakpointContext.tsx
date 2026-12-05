/**
 * @file BreakpointContext.tsx
 * @description Tells client media components which breakpoint layout they sit
 *              in, so they can request images and videos sized for it.
 * @author ChamathDilshanC
 * @created 2026-12-05
 * @lastModified 2026-12-05
 */

"use client";

import { createContext, useContext, type ReactNode } from "react";
import { MEDIA_WIDTH, type Breakpoint } from "@/lib/media";

const BreakpointContext = createContext<Breakpoint>("desktop");

/**
 * Marks a subtree as one breakpoint's layout. Rendered by BreakpointSwitch
 * around each variant; it adds no DOM.
 *
 * @param props.breakpoint - The layout the children belong to.
 * @param props.children - That layout.
 * @returns The children, with the breakpoint in context.
 * @example <BreakpointProvider breakpoint="phone"><HeroPhone /></BreakpointProvider>
 */
export function BreakpointProvider({ breakpoint, children }: { breakpoint: Breakpoint; children: ReactNode }): React.JSX.Element {
  return <BreakpointContext.Provider value={breakpoint}>{children}</BreakpointContext.Provider>;
}

/**
 * Largest media width worth fetching in the current layout. Outside any
 * BreakpointSwitch (for example in the shared chrome) it is the desktop width.
 *
 * @returns Width in pixels, from MEDIA_WIDTH.
 * @example const width = useMediaWidth(); // 1200 inside the phone layout
 */
export function useMediaWidth(): number {
  return MEDIA_WIDTH[useContext(BreakpointContext)];
}
