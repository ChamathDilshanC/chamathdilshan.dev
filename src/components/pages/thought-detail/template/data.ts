/**
 * @file data.ts
 * @description Props shared by every section of the thought (article)
 *              template. Each section reads the CMS article it is given (see
 *              docs/frontend/CMS_MAPPING.md).
 * @author ChamathDilshanC
 * @created 2026-12-05
 * @lastModified 2026-12-05
 */

import type { Article } from "@/content/contracts";

/** Props of every section of the thought template. */
export interface ThoughtProps {
  /** The article shown. */
  article: Article;
  /** Other published articles for “More thoughts”, newest first. */
  more: Article[];
  /** The article published before this one, if any (“Previous” link). */
  previous: Article | null;
}
