/**
 * @file Hero.tsx
 * @description Full-screen hero: oversized wordmark rows, portrait, slogan, phase rows and discipline index (CMS: profile, Home → Hero).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import { BreakpointSwitch } from "@/components/framer/BreakpointSwitch";
import { HeroDesktop } from "./variants/HeroDesktop";
import { HeroPhone } from "./variants/HeroPhone";
import { HeroTablet } from "./variants/HeroTablet";

/**
 * Full-screen hero: oversized wordmark rows, portrait, slogan, phase rows and discipline index (CMS: profile, Home → Hero).
 *
 * Renders all three breakpoint layouts; CSS media queries show exactly one,
 * so the server-rendered HTML is correct before any JavaScript runs.
 *
 * @returns {React.JSX.Element} The Hero section.
 * @example
 * <Hero />
 */
export function Hero(): React.JSX.Element {
  return (
    <BreakpointSwitch
      desktop={<HeroDesktop />}
      tablet={<HeroTablet />}
      phone={<HeroPhone />}
    />
  );
}
