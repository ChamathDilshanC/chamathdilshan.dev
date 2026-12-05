/**
 * @file ThoughtsPage.tsx
 * @description Thoughts (blog) index page body (rendered inside the shared site layout).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-06
 */

import type { Article, ThoughtsPageContent } from "@/content/contracts";
import { Header } from "./sections/Header";
import { ThoughtsList } from "./sections/ThoughtsList";
import { THOUGHTS_TYPE_CLASS } from "@/lib/fonts";

/** Class list of the page root; scopes the page's styles and typography presets,
 *  including the Thoughts fonts (Stack Sans titles, Inter text). */
const PAGE_CLASS = `framer-gvTdB framer-T1Fbv framer-G6qzp framer-wrdywn ${THOUGHTS_TYPE_CLASS}`;

/**
 * Thoughts (blog) index page.
 *
 * Renders the page-level background style, the page root and its sections.
 * Navigation and footer come from the root layout.
 *
 * @param props.page - Heading, kicker and statement of the page (CMS).
 * @param props.articles - Published articles, newest first.
 * @returns {React.JSX.Element} The page body.
 * @example
 * <ThoughtsPage page={pages.thoughts} articles={articles} />
 */
export function ThoughtsPage({ page, articles }: { page: ThoughtsPageContent; articles: Article[] }): React.JSX.Element {
  return (
    <>
      <style data-framer-html-style="">{"html body { background: var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)); }"}</style>
      <div className={PAGE_CLASS} style={{"minHeight":"100vh","width":"auto","display":"contents"}}>
        <main className="framer-4auwxo" data-framer-name="Main">
          <Header page={page} />
          <ThoughtsList articles={articles} />
        </main>
      </div>
    </>
  );
}
