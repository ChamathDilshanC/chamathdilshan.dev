/**
 * @file CreativePhilosophy.tsx
 * @description Emblem block (circular ring text, two statements, giant word, owner logo) and three pillar cards (CMS: Home → Emblem, Pillars).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import { BreakpointSwitch } from "@/components/framer/BreakpointSwitch";
import { CreativePhilosophyDesktop } from "./variants/CreativePhilosophyDesktop";
import { CreativePhilosophyPhone } from "./variants/CreativePhilosophyPhone";
import { CreativePhilosophyTablet } from "./variants/CreativePhilosophyTablet";

/**
 * Emblem block (circular ring text, two statements, giant word, owner logo) and three pillar cards (CMS: Home → Emblem, Pillars).
 *
 * Renders all three breakpoint layouts; CSS media queries show exactly one,
 * so the server-rendered HTML is correct before any JavaScript runs.
 *
 * @returns {React.JSX.Element} The Creative Philosophy section.
 * @example
 * <CreativePhilosophy />
 */
export function CreativePhilosophy(): React.JSX.Element {
  return (
    <BreakpointSwitch
      desktop={<CreativePhilosophyDesktop />}
      tablet={<CreativePhilosophyTablet />}
      phone={<CreativePhilosophyPhone />}
    />
  );
}
