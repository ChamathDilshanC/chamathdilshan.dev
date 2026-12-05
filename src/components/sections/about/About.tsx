/**
 * @file About.tsx
 * @description About section: glitch portrait, bio, maxim, socials and services (CMS: Home → About, profile portraits and brand signature).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import { BreakpointSwitch } from "@/components/framer/BreakpointSwitch";
import { AboutDesktop } from "./variants/AboutDesktop";
import { AboutPhone } from "./variants/AboutPhone";
import { AboutTablet } from "./variants/AboutTablet";

/**
 * About section: glitch portrait, bio, maxim, socials and services (CMS: Home → About, profile portraits and brand signature).
 *
 * Renders all three breakpoint layouts; CSS media queries show exactly one,
 * so the server-rendered HTML is correct before any JavaScript runs.
 *
 * @returns {React.JSX.Element} The About section.
 * @example
 * <About />
 */
export function About(): React.JSX.Element {
  return (
    <BreakpointSwitch
      desktop={<AboutDesktop />}
      tablet={<AboutTablet />}
      phone={<AboutPhone />}
    />
  );
}
