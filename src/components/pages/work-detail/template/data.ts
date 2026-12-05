/**
 * @file data.ts
 * @description Props of the work case-study template and the rules that turn
 *              a CMS project into its blocks. Each block reads one project
 *              field (see docs/frontend/CMS_MAPPING.md); a block with nothing
 *              to show is left out.
 * @author ChamathDilshanC
 * @created 2026-12-05
 * @lastModified 2026-12-05
 */

import type { Project, Testimonial } from "@/content/contracts";

export { sentences } from "@/content/site";

/** Props of every section of the work case-study template. */
export interface WorkProps {
  /** The project shown. */
  project: Project;
  /** Other projects for “More projects”, newest first. */
  more: Project[];
  /** A visible testimonial linked to this project, if any. */
  testimonial: Testimonial | null;
}

/**
 * Splits a title into the two halves of the split headline (first word, rest).
 *
 * @param title - The project title.
 * @returns `[first word, remaining words]`.
 * @example
 * titleHalves("Silent Gravity"); // ["Silent", "Gravity"]
 */
export function titleHalves(title: string): [string, string] {
  const [first = "", ...rest] = title.trim().split(/\s+/);
  return [first, rest.join(" ")];
}

/** Purpose shown in the hero caption and closing blocks: purpose, else introduction. */
export const purposeText = (p: Project): string => p.purpose || p.introduction || p.summary;

/** Text of the solution block: the architecture notes, joined. */
export const solutionText = (p: Project): string => p.architecture.map((a) => a.body).filter(Boolean).join(" ");

/** The project's public link: live site, else repository. */
export const projectLink = (p: Project): string | null => p.links.live || p.links.repository || null;

/** Caption of a gallery item: its alt text. */
export const galleryCaption = (p: Project, i: number): string => p.gallery[i]?.alt ?? "";
