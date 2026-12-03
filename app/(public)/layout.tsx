/**
 * @file layout.tsx
 * @description Layout for every public route: wraps pages in the shared
 * header/footer frame (see components/layout/public-chrome.tsx).
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-03
 */
import type { ReactNode } from "react";
import { PublicChrome } from "@/components/layout/public-chrome";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return <PublicChrome>{children}</PublicChrome>;
}
