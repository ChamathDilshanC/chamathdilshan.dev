/**
 * @file SiteDocument.tsx
 * @description The public site's `<html>` document: global styles
 *              (self-hosted fonts, shared component CSS, breakpoint helpers)
 *              and the persistent chrome (smooth scrolling, navigation,
 *              footer). Used by the `(site)` root layout and by the global
 *              404 page, which renders outside every layout.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import { connection } from "next/server";
import { preload } from "react-dom";
import { ActiveLinks } from "@/components/layout/ActiveLinks";
import { Footer } from "@/components/layout/footer/Footer";
import { Navigation } from "@/components/layout/navigation/Navigation";
import { SmoothScrollContainer } from "@/components/layout/SmoothScrollContainer";
import "@/styles/framer/fonts.css";
import "@/styles/framer/framer.css";
import "@/styles/framer/breakpoints.css";
import "@/styles/framer/runtime.css";
import "@/styles/site.css";

/**
 * Latin subsets of the two Inter weights that set almost every heading and
 * label (700 and 600). Preloading them lets text paint in its final font on
 * the first frame instead of swapping in later.
 */
const CRITICAL_FONTS = ["/fonts/syRNPWzAMIrcJ3wIlPIP43KjQs.woff2", "/fonts/yDtI2UI8XcEg1W2je9XPN3Noo.woff2"];

/** Class list of the shared layout wrapper (navigation + page + footer). */
const LAYOUT_CLASS = "framer-GpaTP framer-2kKui framer-18X1S framer-1agdyil";

/**
 * Public HTML shell. The navigation and footer stay mounted across
 * client-side navigations, so moving between pages only swaps `children`.
 *
 * @param props.children - The page body.
 * @returns The `<html>` document (async: waits for the request, see above).
 */
export async function SiteDocument({ children }: Readonly<{ children: React.ReactNode }>): Promise<React.JSX.Element> {
  // Render every public page per request: Next.js only puts the CSP nonce
  // (set in src/proxy.ts) on its scripts when the page is rendered for the
  // request. A prerendered page would carry no nonce and the policy
  // ('strict-dynamic') would block every script. CMS reads stay cached.
  await connection();
  for (const href of CRITICAL_FONTS) preload(href, { as: "font", type: "font/woff2", crossOrigin: "" });
  return (
    // suppressHydrationWarning: browser extensions commonly inject attributes on <html>.
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body>
        <div id="main">
          <div className={LAYOUT_CLASS}>
            <SmoothScrollContainer />
            <Navigation />
            {children}
            <div />
            <div className="framer-3np7ua" />
            <Footer />
          </div>
        </div>
        <div id="overlay" />
        <ActiveLinks />
      </body>
    </html>
  );
}
