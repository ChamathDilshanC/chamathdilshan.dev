/**
 * @file Concept.tsx
 * @description Principles block: image, titled headline, panel statement, two cards and an image/video panel (CMS: Home → Principles).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import { BreakpointSwitch } from "@/components/framer/BreakpointSwitch";
import { ConceptDesktop } from "./variants/ConceptDesktop";
import { ConceptPhone } from "./variants/ConceptPhone";
import { ConceptTablet } from "./variants/ConceptTablet";

/**
 * Principles block: image, titled headline, panel statement, two cards and an image/video panel (CMS: Home → Principles).
 *
 * Renders all three breakpoint layouts; CSS media queries show exactly one,
 * so the server-rendered HTML is correct before any JavaScript runs.
 *
 * @returns {React.JSX.Element} The Concept section.
 * @example
 * <Concept />
 */
export function Concept(): React.JSX.Element {
  return (
    <BreakpointSwitch
      desktop={<ConceptDesktop />}
      tablet={<ConceptTablet />}
      phone={<ConceptPhone />}
    />
  );
}
