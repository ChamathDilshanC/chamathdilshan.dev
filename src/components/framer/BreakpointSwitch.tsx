/**
 * @file BreakpointSwitch.tsx
 * @description Server component that renders one layout per breakpoint and
 *              lets CSS decide which is visible. Because the switch happens
 *              in CSS, the correct layout is shown on first paint with no
 *              hydration mismatch or layout shift.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */

import type { ReactNode } from "react";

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
 * Renders the three breakpoint layouts side by side.
 *
 * @param {BreakpointSwitchProps} props - One node per breakpoint.
 * @returns {React.JSX.Element} Wrapped layouts.
 * @example
 * <BreakpointSwitch desktop={<HeroDesktop />} tablet={<HeroTablet />} phone={<HeroPhone />} />
 */
export function BreakpointSwitch({ desktop, tablet, phone }: BreakpointSwitchProps): React.JSX.Element {
  return (
    <>
      <div className={VARIANT_CLASS.desktop} data-breakpoint="desktop">
        {desktop}
      </div>
      <div className={VARIANT_CLASS.phone} data-breakpoint="phone">
        {phone}
      </div>
      <div className={VARIANT_CLASS.tablet} data-breakpoint="tablet">
        {tablet}
      </div>
    </>
  );
}
