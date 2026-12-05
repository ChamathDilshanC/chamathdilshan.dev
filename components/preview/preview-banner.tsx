/**
 * @file preview-banner.tsx
 * @description Reminds the owner that unpublished drafts are being shown, and
 * offers the way out. Rendered only while draft mode is on.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */
"use client";

import { usePathname } from "next/navigation";

export function PreviewBanner() {
  const pathname = usePathname();
  return (
    <p role="status" className="fixed inset-x-0 bottom-0 z-[90] flex items-center justify-center gap-3 bg-ink px-4 py-2 text-small font-semibold text-white">
      Previewing unpublished drafts
      {/* A full navigation, not a client transition: the route clears cookies. */}
      <a href={`/api/preview/exit?path=${encodeURIComponent(pathname)}`} className="bg-lime px-2 py-1 text-ink uppercase">
        Exit preview
      </a>
    </p>
  );
}
