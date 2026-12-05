/**
 * @file data.ts
 * @description Props of the work case-study template and the rules that turn
 *              a CMS project into its blocks. Each block reads one project
 *              field (see docs/frontend/CMS_MAPPING.md); a block with nothing
 *              to show is left out.
 * @author ChamathDilshanC
 * @created 2026-12-05
 * @lastModified 2026-12-06
 */

import type { Project, Skill, Testimonial } from "@/content/contracts";
import { sentences } from "@/content/site";

export { sentences } from "@/content/site";

/** Props of every section of the work case-study template. */
export interface WorkProps {
  /** The project shown. */
  project: Project;
  /** Other projects for “More projects”, newest first. */
  more: Project[];
  /** A visible testimonial linked to this project, if any. */
  testimonial: Testimonial | null;
  /** The owner's skills; an icon picked there is the logo of that technology. */
  skills?: Skill[];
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

/**
 * Headline and paragraph of the Solution block. The headline sits in a
 * fixed-height column sized for a few words, so it is the first architecture
 * note's title; only without titles does it fall back to the first sentence
 * of the notes. Every note's body stays in the paragraph.
 *
 * @param p - The project.
 * @returns `[headline, paragraph]`.
 * @example
 * solutionCopy(project); // ["Authentication and Integration API Routes", "Backend endpoints located in …"]
 */
export function solutionCopy(p: Project): [string, string] {
  const title = p.architecture.find((a) => a.title.trim())?.title.trim();
  return title ? [title, solutionText(p)] : sentences(solutionText(p));
}

/** The project's public link: live site, else repository. */
export const projectLink = (p: Project): string | null => p.links.live || p.links.repository || null;

/** Caption of a gallery item: its alt text. */
export const galleryCaption = (p: Project, i: number): string => p.gallery[i]?.alt ?? "";
