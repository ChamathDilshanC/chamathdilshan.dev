/**
 * @file FeaturedStudy.tsx
 * @description Selected work block: title, statement, body and three project thumbnails (CMS: Home → Selected work).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import { BreakpointSwitch } from "@/components/framer/BreakpointSwitch";
import { FeaturedStudyDesktop } from "./variants/FeaturedStudyDesktop";
import { FeaturedStudyPhone } from "./variants/FeaturedStudyPhone";
import { FeaturedStudyTablet } from "./variants/FeaturedStudyTablet";

/**
 * Selected work block: title, statement, body and three project thumbnails (CMS: Home → Selected work).
 *
 * Renders all three breakpoint layouts; CSS media queries show exactly one,
 * so the server-rendered HTML is correct before any JavaScript runs.
 *
 * @returns {React.JSX.Element} The Featured Study section.
 * @example
 * <FeaturedStudy />
 */
export function FeaturedStudy(): React.JSX.Element {
  return (
    <BreakpointSwitch
      desktop={<FeaturedStudyDesktop />}
      tablet={<FeaturedStudyTablet />}
      phone={<FeaturedStudyPhone />}
    />
  );
}
