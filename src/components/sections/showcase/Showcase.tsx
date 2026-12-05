/**
 * @file Showcase.tsx
 * @description Quote block with a parallax portrait and a link to the owner's YouTube channel (CMS: Home → Quote, profile).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import { BreakpointSwitch } from "@/components/framer/BreakpointSwitch";
import { ShowcaseDesktop } from "./variants/ShowcaseDesktop";
import { ShowcasePhone } from "./variants/ShowcasePhone";
import { ShowcaseTablet } from "./variants/ShowcaseTablet";

/**
 * Quote block with a parallax portrait and a link to the owner's YouTube channel (CMS: Home → Quote, profile).
 *
 * Renders all three breakpoint layouts; CSS media queries show exactly one,
 * so the server-rendered HTML is correct before any JavaScript runs.
 *
 * @returns {React.JSX.Element} The Showcase section.
 * @example
 * <Showcase />
 */
export function Showcase(): React.JSX.Element {
  return (
    <BreakpointSwitch
      desktop={<ShowcaseDesktop />}
      tablet={<ShowcaseTablet />}
      phone={<ShowcasePhone />}
    />
  );
}
