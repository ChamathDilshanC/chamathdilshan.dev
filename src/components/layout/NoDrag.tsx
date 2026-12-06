/**
 * @file NoDrag.tsx
 * @description Stops images, videos and links on the public site from being
 *              dragged out of the page. CSS (`-webkit-user-drag` in
 *              runtime.css) covers Chromium and Safari; Firefox needs this
 *              `dragstart` guard.
 * @author ChamathDilshanC
 * @created 2026-12-07
 * @lastModified 2026-12-07
 */

"use client";

import { useEffect } from "react";

/** Elements whose drag starts are cancelled; form fields keep theirs. */
const DRAG_TARGETS = "img, video, picture, svg, a";

/**
 * Cancels a drag that starts on media or a link.
 *
 * @param event - The `dragstart` event.
 * @returns Nothing; calls `preventDefault()` for matching targets.
 * @example
 * document.addEventListener("dragstart", blockMediaDrag);
 */
export function blockMediaDrag(event: DragEvent): void {
  // Text-node targets (a dragged text selection) have no `closest`.
  const target = event.target as { closest?: (selector: string) => unknown } | null;
  if (typeof target?.closest === "function" && target.closest(DRAG_TARGETS)) event.preventDefault();
}

/**
 * Behaviour: renders nothing. Side effect: one `dragstart` listener on the
 * document while mounted, removed on unmount. Client-only.
 *
 * @returns null.
 */
export function NoDrag(): null {
  useEffect(() => {
    document.addEventListener("dragstart", blockMediaDrag);
    return () => document.removeEventListener("dragstart", blockMediaDrag);
  }, []);
  return null;
}
