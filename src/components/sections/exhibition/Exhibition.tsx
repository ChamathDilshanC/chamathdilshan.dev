/**
 * @file Exhibition.tsx
 * @description Featured project block: cover, summary, status, years, stack and a media panel (CMS: Home → Spotlight project).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import { BreakpointSwitch } from "@/components/framer/BreakpointSwitch";
import { ExhibitionDesktop } from "./variants/ExhibitionDesktop";
import { ExhibitionPhone } from "./variants/ExhibitionPhone";
import { ExhibitionTablet } from "./variants/ExhibitionTablet";

/**
 * Featured project block: cover, summary, status, years, stack and a media panel (CMS: Home → Spotlight project).
 *
 * Renders all three breakpoint layouts; CSS media queries show exactly one,
 * so the server-rendered HTML is correct before any JavaScript runs.
 *
 * @returns {React.JSX.Element} The Exhibition section.
 * @example
 * <Exhibition />
 */
export function Exhibition(): React.JSX.Element {
  return (
    <BreakpointSwitch
      desktop={<ExhibitionDesktop />}
      tablet={<ExhibitionTablet />}
      phone={<ExhibitionPhone />}
    />
  );
}
