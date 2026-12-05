/**
 * @file page.tsx
 * @description Admin panel: the `/ChamathDilshanC/experience/[id]` page.
 * @author ChamathDilshanC
 * @created 2026-11-05
 * @lastModified 2026-12-05
 */

"use client";

import { useParams } from "next/navigation";
import { EntityEditor } from "@/components/admin/entity-editor";

export default function EditExperiencePage() {
  const { id } = useParams<{ id: string }>();
  return <EntityEditor key={id} kind="experience" id={Number(id)} />;
}
