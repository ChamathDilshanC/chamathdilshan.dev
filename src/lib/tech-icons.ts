/**
 * @file tech-icons.ts
 * @description Logos for a project's technologies: the icon picked for the
 *              matching skill in the admin, else a theSVG brand icon from a
 *              small committed index (src/data/tech-icons.json).
 * @author ChamathDilshanC
 * @created 2026-12-06
 * @lastModified 2026-12-06
 */

import index from "@/data/tech-icons.json";
import type { Skill } from "@/content/contracts";
import { iconUrl, normalize } from "./thesvg";

/**
 * Common technology names (normalised) -> `slug/variant` on theSVG. Built
 * from theSVG's registry (2 MB, too large for Next's fetch cache) for exact
 * name matches only, so a logo is never a guess; mono variants first. Names
 * missing here show as text.
 */
const INDEX: Readonly<Record<string, string>> = index;

/** One technology with its logo, if one is known. */
export interface TechLogo {
  name: string;
  /** Logo URL (theSVG), or null to show the name alone. */
  icon: string | null;
}

/**
 * The logo of one technology.
 *
 * @param name - Technology name as written on the project, e.g. "Next.js".
 * @param skills - The owner's skills; an icon picked there wins.
 * @returns A theSVG URL, or null when none is known.
 * @example
 * techIcon("Next.js", []); // "https://thesvg.org/icons/nextdotjs/mono.svg"
 * techIcon("Our own tool", []); // null
 */
export function techIcon(name: string, skills: readonly Skill[] = []): string | null {
  const key = normalize(name);
  if (!key) return null;
  const own = skills.find((skill) => skill.icon && normalize(skill.name) === key)?.icon;
  if (own) return own;
  const entry = INDEX[key];
  if (!entry) return null;
  const [slug, variant] = entry.split("/");
  return slug ? iconUrl(slug, variant) : null;
}

/**
 * A project's technologies with their logos, each name once, in order.
 *
 * @param tech - The project's flat technology list.
 * @param skills - The owner's skills (their icons win).
 * @returns The logos to show.
 * @example
 * techLogos(["React", "react", "Our tool"]); // [{ name: "React", icon: "…/react/mono.svg" }, { name: "Our tool", icon: null }]
 */
export function techLogos(tech: readonly string[], skills: readonly Skill[] = []): TechLogo[] {
  const seen = new Set<string>();
  const logos: TechLogo[] = [];
  for (const raw of tech) {
    const name = raw.trim();
    const key = normalize(name);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    logos.push({ name, icon: techIcon(name, skills) });
  }
  return logos;
}
