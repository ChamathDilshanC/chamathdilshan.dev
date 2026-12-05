/**
 * @file Process.tsx
 * @description Process block: background image, title, subline and four module cards (CMS: Home → Settle).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import { BreakpointSwitch } from "@/components/framer/BreakpointSwitch";
import { ProcessDesktop } from "./variants/ProcessDesktop";
import { ProcessPhone } from "./variants/ProcessPhone";
import { ProcessTablet } from "./variants/ProcessTablet";

/**
 * Process block: background image, title, subline and four module cards (CMS: Home → Settle).
 *
 * Renders all three breakpoint layouts; CSS media queries show exactly one,
 * so the server-rendered HTML is correct before any JavaScript runs.
 *
 * @returns {React.JSX.Element} The Process section.
 * @example
 * <Process />
 */
export function Process(): React.JSX.Element {
  return (
    <BreakpointSwitch
      desktop={<ProcessDesktop />}
      tablet={<ProcessTablet />}
      phone={<ProcessPhone />}
    />
  );
}
