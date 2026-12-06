/**
 * @file page.tsx
 * @description Route `/thoughts`: Thoughts index (blog listing).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-07
 */

import { StructuredData } from "@/components/layout/StructuredData";
import { ThoughtsPage } from "@/components/pages/thoughts/ThoughtsPage";
import { EffectsRuntime } from "@/components/providers/EffectsRuntime";
import { getRepository } from "@/content/repositories";
import fx from "@/data/fx/thoughts.json";
import type { FxData } from "@/lib/fx/types";
import { routeMetadata } from "@/content/metadata";
import { breadcrumbNode, collectionNode } from "@/lib/structured-data";
import "@/styles/pages/thoughts.css";

/** Page metadata from the CMS. */
export const generateMetadata = () => routeMetadata("/thoughts");

/**
 * Thoughts index: every published article from the CMS.
 *
 * @returns {Promise<React.JSX.Element>} The page.
 */
export default async function Page(): Promise<React.JSX.Element> {
  const repository = getRepository();
  const [pages, articles] = await Promise.all([repository.getPageContent(), repository.getArticles()]);
  return (
    <>
      <ThoughtsPage page={pages.thoughts} articles={articles} />
      <StructuredData
        nodes={[
          collectionNode({
            type: "Blog",
            path: "/thoughts",
            name: pages.thoughts.meta.title,
            description: pages.thoughts.meta.description,
            items: articles.map((a) => ({ name: a.title, path: `/thoughts/${a.slug}` })),
          }),
          breadcrumbNode([[pages.thoughts.meta.title, "/thoughts"]]),
        ]}
      />
      <EffectsRuntime data={fx as unknown as FxData} />
    </>
  );
}
