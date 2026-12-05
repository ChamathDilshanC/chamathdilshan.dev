/**
 * @file page.tsx
 * @description Admin panel: the `/ChamathDilshanC/projects/[id]` page.
 * @author ChamathDilshanC
 * @created 2026-11-05
 * @lastModified 2026-12-05
 */

"use client";

import { useParams } from "next/navigation";
import { EntityEditor } from "@/components/admin/entity-editor";

export default function EditProjectPage() {
  const { id } = useParams<{ id: string }>();
  return <EntityEditor key={id} kind="project" id={Number(id)} />;
}
