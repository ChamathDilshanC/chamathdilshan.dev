/**
 * @file page.tsx
 * @description Admin panel: the `/ChamathDilshanC/experience/new` page.
 * @author ChamathDilshanC
 * @created 2026-11-05
 * @lastModified 2026-12-05
 */

"use client";

import { EntityEditor } from "@/components/admin/entity-editor";

export default function NewExperiencePage() {
  return <EntityEditor kind="experience" id={null} />;
}
