/**
 * @file page.tsx
 * @description Route `/work`: Work index (all case studies).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import { WorkPage } from "@/components/pages/work/WorkPage";
import { EffectsRuntime } from "@/components/providers/EffectsRuntime";
import { getRepository } from "@/content/repositories";
import fx from "@/data/fx/work.json";
import type { FxData } from "@/lib/fx/types";
import { routeMetadata } from "@/content/metadata";
import "@/styles/pages/work.css";

/** Page metadata from the CMS. */
export const generateMetadata = () => routeMetadata("/work");

/**
 * Work index: every published project from the CMS.
 *
 * @returns {Promise<React.JSX.Element>} The page.
 */
export default async function Page(): Promise<React.JSX.Element> {
  const projects = await getRepository().getProjects();
  return (
    <>
      <WorkPage projects={projects} />
      <EffectsRuntime data={fx as unknown as FxData} />
    </>
  );
}
