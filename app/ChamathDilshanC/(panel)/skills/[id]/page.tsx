/**
 * @file page.tsx
 * @description Edits one skill through drafts, with preview and history.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */
"use client";

import { useParams } from "next/navigation";
import { SkillEditor } from "@/components/admin/skill-editor";

export default function SkillPage() {
  const { id } = useParams<{ id: string }>();
  return <SkillEditor key={id} id={Number(id)} />;
}
