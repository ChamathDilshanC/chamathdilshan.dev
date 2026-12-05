/**
 * @file section-editor.tsx
 * @description Editorial workflow for one section, built on the shared draft
 * editor. Visitors only ever see published content.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */
"use client";

import type { SectionDetail } from "@/lib/admin/api";
import { previewPath } from "@/lib/admin/pages";
import { DraftEditor, type Versioned } from "./draft-editor";
import { ADMIN } from "./shell";

/** Where a section of the current production site appears. */
function livePath(key: string): string {
  if (key === "page.projects") return "/projects";
  if (key === "page.blog") return "/blog";
  if (key === "page.contact") return "/contact";
  if (key === "page.about" || key.startsWith("about.")) return "/about";
  return "/";
}

/** Sections are always visible; layout and switches inside them control what shows. */
const read = (detail: SectionDetail): Versioned => ({
  live: detail.data,
  draft: detail.draft,
  published: null,
  updatedAt: detail.updatedAt,
  draftUpdatedAt: detail.draftUpdatedAt,
});

export function SectionEditor({ detail, onChange }: { detail: SectionDetail; onChange: (next: SectionDetail) => void }) {
  const draftPage = previewPath(detail.key);
  return (
    <DraftEditor
      endpoint={`/api/admin/sections/${encodeURIComponent(detail.key)}`}
      schema={detail.schema}
      record={detail}
      read={read}
      onRecord={onChange}
      noun="section"
      back={{ href: `${ADMIN}/sections`, label: "Sections" }}
      title={() => detail.title}
      description={detail.description}
      uploadFolder={`sections/${detail.key}`}
      previewPath={() => draftPage}
      previewUnavailable="Draft preview is available for new-site sections."
      viewHref={() => draftPage ?? livePath(detail.key)}
    />
  );
}
