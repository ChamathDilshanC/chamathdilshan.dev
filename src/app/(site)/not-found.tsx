/**
 * @file not-found.tsx
 * @description 404 page for `notFound()` calls inside the public site, such as
 *              an unknown project or article slug.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import type { Metadata } from "next";
import { NotFoundBody } from "@/components/pages/not-found/NotFoundBody";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

/**
 * Renders the 404 body; the site layout supplies navigation and footer.
 *
 * @returns The 404 page.
 */
export default function NotFound(): React.JSX.Element {
  return <NotFoundBody />;
}
