/**
 * @file css.d.ts
 * @description Augments React's CSSProperties so inline styles may contain
 *              CSS custom properties (e.g. `--framer-font-size`), which the
 *              typography system relies on heavily.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */

import "react";

declare module "react" {
  interface CSSProperties {
    [customProperty: `--${string}`]: string | number | undefined;
    /** Non-standard WebKit property used to disable image dragging. */
    WebkitUserDrag?: string;
  }
}
