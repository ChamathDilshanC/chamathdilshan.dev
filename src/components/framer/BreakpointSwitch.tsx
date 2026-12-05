/**
 * @file BreakpointSwitch.tsx
 * @description Renders one layout per breakpoint. The server renders all
 *              three and CSS shows the right one, so the first paint is
 *              correct with no hydration mismatch or layout shift. In the
 *              browser only the active layout stays mounted, which makes
 *              client-side navigation build a third of the DOM. Each layout
 *              also gets its breakpoint in context, so media inside it is
 *              fetched at a size that suits it.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

"use client";

import type { ReactNode } from "react";
import { useActiveBreakpoint } from "@/hooks/useActiveBreakpoint";
import { BreakpointProvider } from "./BreakpointContext";

/** Props for {@link BreakpointSwitch}. */
export interface BreakpointSwitchProps {
  /** Layout for viewports >= 1200px. */
  desktop: ReactNode;
  /** Layout for 810px – 1199.98px. */
  tablet: ReactNode;
  /** Layout for <= 809.98px. */
  phone: ReactNode;
}

/**
 * Wrapper classes: `ssr-variant` is `display: contents` (no layout impact);
 * the `hidden-*` helpers in `breakpoints.css` hide the wrapper outside its range.
 */
const VARIANT_CLASS = {
  desktop: "ssr-variant hidden-1804j3v hidden-1qb745e",
  tablet: "ssr-variant hidden-1804j3v hidden-147ebue",
  phone: "ssr-variant hidden-147ebue hidden-1qb745e",
} as const;

/**
 * Renders the breakpoint layouts. Client component: the layouts themselves
 * stay server components, passed in as props.
 *
 * Behaviour: while hydrating, all three layouts are rendered exactly as the
 * server sent them. Right after hydration (and on every client-side mount)
 * only the active layout is kept, so hidden layouts cost no DOM, observers or
 * downloads. On a breakpoint change (rotation, resize) the matching layout is
 * mounted in its place; EffectsRuntime then re-initialises the effects. The
 * wrappers keep fixed positions, so the visible layout is never remounted.
 *
 * @param {BreakpointSwitchProps} props - One node per breakpoint.
 * @returns {React.JSX.Element} Wrapped layouts.
 * @example
 * <BreakpointSwitch desktop={<HeroDesktop />} tablet={<HeroTablet />} phone={<HeroPhone />} />
 */
export function BreakpointSwitch({ desktop, tablet, phone }: BreakpointSwitchProps): React.JSX.Element {
  const active = useActiveBreakpoint();
  const shows = (bp: keyof typeof VARIANT_CLASS) => active === null || active === bp;
  return (
    <>
      {shows("desktop") && (
        <div className={VARIANT_CLASS.desktop} data-breakpoint="desktop">
          <BreakpointProvider breakpoint="desktop">{desktop}</BreakpointProvider>
        </div>
      )}
      {shows("phone") && (
        <div className={VARIANT_CLASS.phone} data-breakpoint="phone">
          <BreakpointProvider breakpoint="phone">{phone}</BreakpointProvider>
        </div>
      )}
      {shows("tablet") && (
        <div className={VARIANT_CLASS.tablet} data-breakpoint="tablet">
          <BreakpointProvider breakpoint="tablet">{tablet}</BreakpointProvider>
        </div>
      )}
    </>
  );
}
