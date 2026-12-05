/**
 * @file TermsOfUsePage.tsx
 * @description Terms of use page body (rendered inside the shared site layout).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */

import { Header } from "./sections/Header";
import { Content } from "./sections/Content";

/** Class list of the page root; scopes the page's styles and typography presets. */
const PAGE_CLASS = "framer-ROUOz framer-EnPZz framer-hxJ1T framer-kUAeW framer-XYXoI framer-2kKui framer-pFnP9 framer-F9kLk framer-e68eR framer-14y2miu";

/**
 * Terms of use page.
 *
 * Renders the page-level background style, the page root and its sections.
 * Navigation and footer come from the root layout.
 *
 * @returns {React.JSX.Element} The page body.
 * @example
 * <TermsOfUsePage />
 */
export function TermsOfUsePage(): React.JSX.Element {
  return (
    <>
      <style data-framer-html-style="">{"html body { background: var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)); }"}</style>
      <div className={PAGE_CLASS} style={{"minHeight":"100vh","width":"auto","display":"contents"}}>
        <main className="framer-1pi971d" data-framer-name="Main">
          <Header />
          <Content />
        </main>
      </div>
    </>
  );
}
