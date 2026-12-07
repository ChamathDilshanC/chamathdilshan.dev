/**
 * @file CredentialsPage.tsx
 * @description Credentials (certificates and badges) page body, rendered
 *              inside the shared site layout.
 * @author ChamathDilshanC
 * @created 2026-12-08
 * @lastModified 2026-12-08
 */

import type { Credential, ThoughtsPageContent } from "@/content/contracts";
import { Header } from "@/components/pages/thoughts/sections/Header";
import { THOUGHTS_TYPE_CLASS } from "@/lib/fonts";
import { CredentialsGrid } from "./sections/CredentialsGrid";

/** Same page root as Thoughts: its header styles, typography and the light main panel. */
const PAGE_CLASS = `framer-gvTdB framer-T1Fbv framer-G6qzp framer-wrdywn ${THOUGHTS_TYPE_CLASS}`;

/**
 * Credentials page. The header is the Thoughts header (giant fitted heading,
 * kicker and two-line statement, all from the CMS), so the two index pages
 * read as one family; the grid below lists every published credential.
 *
 * @param props.page - Heading, kicker, statement and SEO text (CMS).
 * @param props.credentials - Published credentials, newest issue first.
 * @returns The page body.
 * @example
 * <CredentialsPage page={pages.credentials} credentials={credentials} />
 */
export function CredentialsPage({ page, credentials }: { page: ThoughtsPageContent; credentials: Credential[] }): React.JSX.Element {
  return (
    <>
      <style data-framer-html-style="">{"html body { background: var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)); }"}</style>
      <div className={PAGE_CLASS} style={{ minHeight: "100vh", width: "auto", display: "contents" }}>
        <main className="framer-4auwxo" data-framer-name="Main">
          <Header page={page} />
          <CredentialsGrid credentials={credentials} />
        </main>
      </div>
    </>
  );
}
