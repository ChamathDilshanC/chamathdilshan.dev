/**
 * @file ContactPage.tsx
 * @description Contact page body (rendered inside the shared site layout).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */

import { Contact } from "./sections/Contact";

/** Class list of the page root; scopes the page's styles and typography presets. */
const PAGE_CLASS = "framer-2j576 framer-SXVPL framer-kUAeW framer-hxJ1T framer-pFnP9 framer-gQ3c2 framer-XYXoI framer-2kKui framer-SjGrE framer-oBUW1 framer-1qv14n6";

/**
 * Contact page.
 *
 * Renders the page-level background style, the page root and its sections.
 * Navigation and footer come from the root layout.
 *
 * @returns {React.JSX.Element} The page body.
 * @example
 * <ContactPage />
 */
export function ContactPage(): React.JSX.Element {
  return (
    <>
      <style data-framer-html-style="">{"html body { background: var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255)); }"}</style>
      <div className={PAGE_CLASS} style={{"minHeight":"100vh","width":"auto","display":"contents"}}>
        <main className="framer-3i450x" data-framer-name="Main">
          <Contact />
        </main>
      </div>
    </>
  );
}
