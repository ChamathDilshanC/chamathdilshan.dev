/**
 * @file Intro.tsx
 * @description Intro statement with an image reveal and word-by-word text reveals (CMS: Home → Statement).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import { BreakpointSwitch } from "@/components/framer/BreakpointSwitch";
import { IntroDesktop } from "./variants/IntroDesktop";
import { IntroPhone } from "./variants/IntroPhone";
import { IntroTablet } from "./variants/IntroTablet";

/**
 * Intro statement with an image reveal and word-by-word text reveals (CMS: Home → Statement).
 *
 * Renders all three breakpoint layouts; CSS media queries show exactly one,
 * so the server-rendered HTML is correct before any JavaScript runs.
 *
 * @returns {React.JSX.Element} The Intro section.
 * @example
 * <Intro />
 */
export function Intro(): React.JSX.Element {
  return (
    <BreakpointSwitch
      desktop={<IntroDesktop />}
      tablet={<IntroTablet />}
      phone={<IntroPhone />}
    />
  );
}
