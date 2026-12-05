/**
 * @file page.tsx
 * @description Route `/thoughts`: Thoughts index (blog listing).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import { ThoughtsPage } from "@/components/pages/thoughts/ThoughtsPage";
import { EffectsRuntime } from "@/components/providers/EffectsRuntime";
import { getRepository } from "@/content/repositories";
import fx from "@/data/fx/thoughts.json";
import type { FxData } from "@/lib/fx/types";
import { routeMetadata } from "@/content/metadata";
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
      <EffectsRuntime data={fx as unknown as FxData} />
    </>
  );
}
