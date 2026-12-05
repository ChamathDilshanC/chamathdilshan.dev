/**
 * @file scroll-to-top.ts
 * @description Footer "back to top" button. The original attaches a code
 *              override to the footer button container
 *              (`framer-111c5o8-container`) that smoothly scrolls the window
 *              back to the top when the button is clicked.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */

import type { Cleanup } from "../types";

/** Containers whose button scrolls the page back to the top. */
const SELECTOR = ".framer-111c5o8-container [role='button']";

/**
 * Wires every back-to-top button inside `root`.
 *
 * @param {ParentNode} root - Subtree to scan.
 * @returns {Cleanup} Removes the click listeners.
 * @example
 * const stop = initScrollToTop(document);
 */
export function initScrollToTop(root: ParentNode): Cleanup {
  const onClick = (e: Event) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const buttons = Array.from(root.querySelectorAll<HTMLElement>(SELECTOR));
  buttons.forEach((b) => b.addEventListener("click", onClick));
  return () => buttons.forEach((b) => b.removeEventListener("click", onClick));
}
