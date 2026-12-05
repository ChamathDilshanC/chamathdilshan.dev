/**
 * @file Navigation.tsx
 * @description Public navigation component. Wraps the generated navigation
 *              markup so behaviour (e.g. analytics, active states) can be
 *              added here without touching the layout file.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */

import { NavigationMarkup } from "./NavigationMarkup";

/**
 * Fixed top navigation with logo and page links. Hover roll-over animations
 * on links are handled by the effects runtime (`data-fx-hover-variant`).
 *
 * @returns {React.JSX.Element} The navigation bar.
 * @example
 * <Navigation />
 */
export function Navigation(): React.JSX.Element {
  return <NavigationMarkup />;
}
