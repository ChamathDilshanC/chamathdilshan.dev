/**
 * @file page.tsx
 * @description Route `/work`: Work index (all case studies).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-07
 */

import { StructuredData } from "@/components/layout/StructuredData";
import { WorkPage } from "@/components/pages/work/WorkPage";
import { EffectsRuntime } from "@/components/providers/EffectsRuntime";
import { getRepository } from "@/content/repositories";
import fx from "@/data/fx/work.json";
import type { FxData } from "@/lib/fx/types";
import { routeMetadata } from "@/content/metadata";
import { breadcrumbNode, collectionNode } from "@/lib/structured-data";
import "@/styles/pages/work.css";

/** Page metadata from the CMS. */
export const generateMetadata = () => routeMetadata("/work");

/**
 * Work index: every published project from the CMS.
 *
 * @returns {Promise<React.JSX.Element>} The page.
 */
export default async function Page(): Promise<React.JSX.Element> {
  const repository = getRepository();
  const [projects, pages] = await Promise.all([repository.getProjects(), repository.getPageContent()]);
  const meta = pages.work.meta;
  return (
    <>
      <WorkPage projects={projects} />
      <StructuredData
        nodes={[
          collectionNode({
            type: "CollectionPage",
            path: "/work",
            name: meta.title,
            description: meta.description,
            items: projects.map((p) => ({ name: p.title, path: `/work/${p.slug}` })),
          }),
          breadcrumbNode([[meta.title, "/work"]]),
        ]}
      />
      <EffectsRuntime data={fx as unknown as FxData} />
    </>
  );
}
