/**
 * @file unsaved.ts
 * @description Warns before unsaved edits are lost: closing or reloading the
 * tab, following a link inside the admin, and navigation started from code that
 * asks first. The browser's Back button inside the admin is not intercepted,
 * because the App Router offers no way to cancel it.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */
"use client";

import { useEffect } from "react";

export const LEAVE_MESSAGE = "You have unsaved changes. Leave without saving them?";

/** How many mounted editors currently hold unsaved edits. */
let holders = 0;

export type LinkClick = {
  button: number;
  modified: boolean;
  href: string;
  target: string;
  download: boolean;
};

/**
 * Whether a click on a link would replace the current admin screen without a
 * full page load (which `beforeunload` already covers).
 *
 * @param click - The mouse button, modifier state and link attributes.
 * @param current - The address of the page being edited.
 * @returns True when the owner should be asked first.
 */
export function leavesEditor(click: LinkClick, current: string): boolean {
  if (click.button !== 0 || click.modified || click.download) return false;
  if (click.target && click.target !== "_self") return false;
  const from = new URL(current);
  const to = new URL(click.href, from);
  // Other origins unload the document, so the browser asks by itself.
  if (to.origin !== from.origin) return false;
  return to.pathname !== from.pathname || to.search !== from.search;
}

/**
 * @returns True when nothing is unsaved, or the owner agreed to lose it.
 * Call before navigating from code.
 */
export function confirmLeave(): boolean {
  return holders === 0 || window.confirm(LEAVE_MESSAGE);
}

/**
 * Guards the page while `dirty` is true.
 *
 * Side effects: listens for `beforeunload` and, in the capture phase on
 * `window` so it runs before the router, for clicks on links.
 *
 * @param dirty - Whether there are edits that have not been saved.
 */
export function useUnsavedGuard(dirty: boolean): void {
  useEffect(() => {
    if (!dirty) return;
    holders += 1;
    const unload = (event: BeforeUnloadEvent) => event.preventDefault();
    const click = (event: MouseEvent) => {
      const anchor = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!(anchor instanceof HTMLAnchorElement)) return;
      const leaving = leavesEditor(
        {
          button: event.button,
          modified: event.metaKey || event.ctrlKey || event.shiftKey || event.altKey,
          href: anchor.href,
          target: anchor.target,
          download: anchor.hasAttribute("download"),
        },
        window.location.href,
      );
      if (!leaving || window.confirm(LEAVE_MESSAGE)) return;
      event.preventDefault();
      event.stopPropagation();
    };
    window.addEventListener("beforeunload", unload);
    window.addEventListener("click", click, true);
    return () => {
      holders -= 1;
      window.removeEventListener("beforeunload", unload);
      window.removeEventListener("click", click, true);
    };
  }, [dirty]);
}
