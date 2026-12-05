/**
 * @file ArtistStatement.tsx
 * @description Statement block with keywords, “title top / bottom” headline and two images (CMS: Home → Unknown).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import { BreakpointSwitch } from "@/components/framer/BreakpointSwitch";
import { ArtistStatementDesktop } from "./variants/ArtistStatementDesktop";
import { ArtistStatementPhone } from "./variants/ArtistStatementPhone";
import { ArtistStatementTablet } from "./variants/ArtistStatementTablet";

/**
 * Statement block with keywords, “title top / bottom” headline and two images (CMS: Home → Unknown).
 *
 * Renders all three breakpoint layouts; CSS media queries show exactly one,
 * so the server-rendered HTML is correct before any JavaScript runs.
 *
 * @returns {React.JSX.Element} The Artist Statement section.
 * @example
 * <ArtistStatement />
 */
export function ArtistStatement(): React.JSX.Element {
  return (
    <BreakpointSwitch
      desktop={<ArtistStatementDesktop />}
      tablet={<ArtistStatementTablet />}
      phone={<ArtistStatementPhone />}
    />
  );
}
