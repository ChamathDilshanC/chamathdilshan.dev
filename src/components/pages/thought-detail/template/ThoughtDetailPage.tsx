/**
 * @file ThoughtDetailPage.tsx
 * @description Thought (article) template page body, filled from a CMS article
 *              (rendered inside the shared site layout).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-06
 */

import { Header } from "./sections/Header";
import { Overview } from "./sections/Overview";
import { Article } from "./sections/Article";
import { Summary } from "./sections/Summary";
import { MoreThoughts } from "./sections/MoreThoughts";
import type { ThoughtProps } from "./data";
import { THOUGHTS_TYPE_CLASS } from "@/lib/fonts";

/** Class list of the page root; scopes the page's styles and typography presets,
 *  including the Thoughts fonts (Stack Sans titles, Inter text). */
const PAGE_CLASS = `framer-xIPrT framer-HOb5R framer-XYXoI framer-e68eR framer-18X1S framer-G6qzp framer-hxJ1T framer-gQ3c2 framer-2kKui framer-oBUW1 framer-SjGrE framer-1guz46k ${THOUGHTS_TYPE_CLASS}`;

/**
 * Thought (article) template page.
 *
 * Renders the page-level background style, the page root and its sections,
 * all filled from one CMS article. Navigation and footer come from the root
 * layout. Server component.
 *
 * @param props.article - The article shown.
 * @param props.more - Other articles for “More thoughts”.
 * @param props.previous - The previous article, or null to hide that link.
 * @returns {React.JSX.Element} The page body.
 * @example
 * <ThoughtDetailPage article={article} more={more} previous={previous} />
 */
export function ThoughtDetailPage(props: ThoughtProps): React.JSX.Element {
  return (
    <>
      <style data-framer-html-style="">{"html body { background: var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)); }"}</style>
      <div className={PAGE_CLASS} style={{"minHeight":"100vh","width":"auto","display":"contents"}}>
        <main className="framer-1a5blp1" data-framer-name="Main">
          <Header {...props} />
          <Overview {...props} />
          <Article article={props.article} />
          <Summary {...props} />
          <MoreThoughts {...props} />
        </main>
      </div>
    </>
  );
}
