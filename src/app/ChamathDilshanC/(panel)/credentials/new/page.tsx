/**
 * @file page.tsx
 * @description Admin panel: the `/ChamathDilshanC/credentials/new` page.
 * @author ChamathDilshanC
 * @created 2026-12-08
 * @lastModified 2026-12-08
 */

"use client";

import { EntityEditor } from "@/components/admin/entity-editor";

export default function NewCredentialPage() {
  return <EntityEditor kind="credential" id={null} />;
}
