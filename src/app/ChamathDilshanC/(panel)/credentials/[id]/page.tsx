/**
 * @file page.tsx
 * @description Admin panel: the `/ChamathDilshanC/credentials/[id]` page.
 * @author ChamathDilshanC
 * @created 2026-12-08
 * @lastModified 2026-12-08
 */

"use client";

import { useParams } from "next/navigation";
import { EntityEditor } from "@/components/admin/entity-editor";

export default function EditCredentialPage() {
  const { id } = useParams<{ id: string }>();
  return <EntityEditor key={id} kind="credential" id={Number(id)} />;
}
