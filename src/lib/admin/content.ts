/**
 * @file content.ts
 * @description Addresses and shared behaviour of versioned collection items:
 * projects, articles, companies, skills and credentials.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-08
 */
import type { ContentDraftSummary, ContentKind, ContentState } from "./api";

/** The list of drafts waiting to be published, across every collection. */
export const CONTENT_DRAFTS = "/api/admin/content-drafts";

/** Fields that publishing, unpublishing and archiving control, never a draft. */
export const VISIBILITY_FIELDS: Record<ContentKind, readonly string[]> = {
  project: ["published", "archived"],
  post: ["published"],
  experience: ["published"],
  skill: [],
  credential: ["published"],
};

/**
 * @param kind - The collection.
 * @param id - The item.
 * @returns Base address of the item's versions.
 * @example contentPath("post", 3) // "/api/admin/content/post/3"
 */
export const contentPath = (kind: ContentKind, id: number) => `/api/admin/content/${kind}/${id}`;

/** The API's record as the shared draft editor reads it. */
export const readState = (state: ContentState) => ({
  live: state.live,
  draft: state.draft,
  published: state.published,
  updatedAt: state.updatedAt,
  draftUpdatedAt: state.draftUpdatedAt,
});

/** Ids of one collection's items that have unpublished edits. */
export function draftIds(drafts: ContentDraftSummary[] | undefined, kind: ContentKind): Set<number> {
  return new Set((drafts ?? []).filter((draft) => draft.kind === kind).map((draft) => draft.id));
}
