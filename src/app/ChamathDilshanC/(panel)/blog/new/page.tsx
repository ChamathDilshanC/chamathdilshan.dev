/**
 * @file page.tsx
 * @description Admin panel: the `/ChamathDilshanC/blog/new` page.
 * @author ChamathDilshanC
 * @created 2026-11-05
 * @lastModified 2026-12-05
 */

"use client";

import { EntityEditor } from "@/components/admin/entity-editor";

export default function NewPostPage() {
  return <EntityEditor kind="post" id={null} />;
}
