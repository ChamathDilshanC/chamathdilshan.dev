/**
 * @file SmoothScrollContainer.tsx
 * @description Desktop-only smooth scrolling host (hidden on tablet / phone like the original).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */

import { SmoothScroll } from "@/components/providers/SmoothScroll";

/**
 * Desktop-only smooth scrolling host (hidden on tablet / phone like the original).
 *
 * The markup is a faithful port of the original layout; class names are
 * stable hashes that map onto `src/styles/framer/framer.css`. Animated
 * elements are tagged with `data-fx*` attributes which the client-side
 * effects runtime (`src/lib/fx`) reads to drive motion.
 *
 * @returns {React.JSX.Element} The rendered markup.
 */
export function SmoothScrollContainer(): React.JSX.Element {
  return (
    <div className="framer-jsdzb-container hidden-acnwf hidden-fqooh">
      <SmoothScroll intensity={16} />
    </div>
  );
}
