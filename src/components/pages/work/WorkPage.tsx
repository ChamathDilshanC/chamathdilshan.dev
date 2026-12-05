/**
 * @file WorkPage.tsx
 * @description Work index page body (rendered inside the shared site layout).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import type { Project } from "@/content/contracts";
import { WorkList } from "./sections/WorkList";

/** Class list of the page root; scopes the page's styles and typography presets. */
const PAGE_CLASS = "framer-d5DrF framer-1gqnpdj";

/**
 * Work index page.
 *
 * Renders the page-level background style, the page root and its sections.
 * Navigation and footer come from the root layout.
 *
 * @param props.projects - Published projects from the CMS, newest first.
 * @returns {React.JSX.Element} The page body.
 * @example
 * <WorkPage projects={projects} />
 */
export function WorkPage({ projects }: { projects: Project[] }): React.JSX.Element {
  return (
    <>
      <style data-framer-html-style="">{"html body { background: var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)); }"}</style>
      <div className={PAGE_CLASS} style={{"minHeight":"100vh","width":"auto","display":"contents"}}>
        <main className="framer-12s54cv" data-framer-name="Main">
          <WorkList projects={projects} />
        </main>
      <div className="framer-wg6yw" data-framer-name="SEO H1 (hidden)" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
        <h1 dir="auto" style={{"--font-selector":"SW50ZXItQm9sZA==","--framer-font-weight":"700","--framer-text-color":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a)"}} className="framer-text">
          Work
        </h1>
      </div>
      </div>
    </>
  );
}
