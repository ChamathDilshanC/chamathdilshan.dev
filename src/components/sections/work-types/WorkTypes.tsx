/**
 * @file WorkTypes.tsx
 * @description Archive headline and five discipline rows with animated marker lines (CMS: Home → Archive, Disciplines).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import { BreakpointSwitch } from "@/components/framer/BreakpointSwitch";
import { WorkTypesDesktop } from "./variants/WorkTypesDesktop";
import { WorkTypesPhone } from "./variants/WorkTypesPhone";
import { WorkTypesTablet } from "./variants/WorkTypesTablet";

/**
 * Archive headline and five discipline rows with animated marker lines (CMS: Home → Archive, Disciplines).
 *
 * Renders all three breakpoint layouts; CSS media queries show exactly one,
 * so the server-rendered HTML is correct before any JavaScript runs.
 *
 * @returns {React.JSX.Element} The Work Types section.
 * @example
 * <WorkTypes />
 */
export function WorkTypes(): React.JSX.Element {
  return (
    <BreakpointSwitch
      desktop={<WorkTypesDesktop />}
      tablet={<WorkTypesTablet />}
      phone={<WorkTypesPhone />}
    />
  );
}
