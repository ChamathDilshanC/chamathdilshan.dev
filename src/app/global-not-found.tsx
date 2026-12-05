/**
 * @file global-not-found.tsx
 * @description 404 page for URLs that match no route. The site has two root
 *              layouts (public site and admin), so Next.js renders this page
 *              outside both; it wraps the site's 404 body in the site document.
 * @author ChamathDilshanC
 * @created 2026-12-05
 * @lastModified 2026-12-05
 */

import type { Metadata } from "next";
import { SiteDocument } from "@/components/layout/SiteDocument";
import { NotFoundBody } from "@/components/pages/not-found/NotFoundBody";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

/**
 * Renders the public 404 page inside the site document.
 *
 * @returns The 404 document.
 */
export default function GlobalNotFound(): React.JSX.Element {
  return (
    <SiteDocument>
      <NotFoundBody />
    </SiteDocument>
  );
}
