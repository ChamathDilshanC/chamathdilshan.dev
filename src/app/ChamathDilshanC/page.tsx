/**
 * @file page.tsx
 * @description Admin panel: the `/ChamathDilshanC` page.
 * @author ChamathDilshanC
 * @created 2026-11-05
 * @lastModified 2026-12-05
 */

import { redirect } from "next/navigation";

export default function AdminIndex() {
  redirect("/ChamathDilshanC/dashboard");
}
