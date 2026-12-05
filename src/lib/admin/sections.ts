/**
 * @file sections.ts
 * @description Pure helpers for the section list and editor: grouping,
 * describing what differs between two versions, and preview window sizes.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */
import type { JsonSchemaRoot, SectionSummary } from "./api";

export type SectionGroup = { name: string; title: string; description: string; items: SectionSummary[] };

const GROUPS: Array<[name: string, title: string, description: string]> = [
  ["New site · Home", "Home page", "The new home page. Layout controls order and visibility."],
  ["New site · Pages", "Pages", "About, Work, Thoughts and Contact."],
  ["New site · Global", "Global", "Profile, navigation and search defaults, shown everywhere."],
  ["New site · Legal", "Legal", "Privacy policy and terms of use."],
  ["Home", "Current production · Home", "The site that is live today."],
  ["Pages", "Current production · Pages", "The site that is live today."],
  ["Global", "Current production · Global", "The site that is live today."],
];

/**
 * Words people search for that a section's title doesn't contain: the
 * images and settings it holds. The profile section, for example, owns the
 * home hero portrait, so a search for "hero" must find it too.
 */
const SECTION_KEYWORDS: Record<string, string> = {
  "v2.profile": "hero portrait portraits photo picture image about quote contact background avatar logo signature brand branding name email socials",
  "v2.navigation": "menu links header footer",
  "v2.seo": "title description social image share google",
  "v2.home.selected-work": "right image cover detail thumbnails projects links shipped systems",
};

/**
 * @param sections - Sections as listed by the API.
 * @param query - Optional search over keys, titles, descriptions, groups and
 * the keywords of what each section holds (SECTION_KEYWORDS).
 * @returns Non-empty groups in editing order; unknown groups come last.
 * @example groupSections(all, "hero") // the Home hero section and the Profile (hero portrait)
 */
export function groupSections(sections: SectionSummary[], query = ""): SectionGroup[] {
  const wanted = query.trim().toLowerCase();
  const haystack = (s: SectionSummary) => `${s.key} ${s.title} ${s.description} ${s.group} ${SECTION_KEYWORDS[s.key] ?? ""}`.toLowerCase();
  const matches = sections.filter((s) => !wanted || haystack(s).includes(wanted));
  const known = new Set(GROUPS.map(([name]) => name));
  const extra = [...new Set(matches.map((s) => s.group).filter((g) => !known.has(g)))].map((g): [string, string, string] => [g, g, ""]);
  return [...GROUPS, ...extra]
    .map(([name, title, description]) => ({ name, title, description, items: matches.filter((s) => s.group === name) }))
    .filter((group) => group.items.length > 0);
}

/** JSON with object keys sorted, so key order never counts as a change. */
export function stable(value: unknown): string {
  return JSON.stringify(value, (_key, entry: unknown) =>
    entry && typeof entry === "object" && !Array.isArray(entry)
      ? Object.fromEntries(Object.entries(entry).sort(([a], [b]) => a.localeCompare(b)))
      : entry,
  );
}

/** Titles of the top-level fields that differ between two versions. */
export function changedFields(a: Record<string, unknown>, b: Record<string, unknown>, schema?: JsonSchemaRoot): string[] {
  const keys = [...new Set([...Object.keys(a), ...Object.keys(b)])];
  return keys.filter((key) => stable(a[key]) !== stable(b[key])).map((key) => schema?.properties?.[key]?.title ?? key);
}

export const PREVIEW_DEVICES = [
  { id: "desktop", label: "Desktop", width: 1440, height: 900 },
  { id: "tablet", label: "Tablet", width: 900, height: 1100 },
  { id: "phone", label: "Phone", width: 390, height: 844 },
] as const;

export type PreviewDevice = (typeof PREVIEW_DEVICES)[number];
