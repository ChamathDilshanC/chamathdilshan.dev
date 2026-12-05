/**
 * @file CopyToClipboard.tsx
 * @description Behaviour island for the footer's phone / e-mail buttons:
 *              clicking copies the value (taken from `aria-label`) and
 *              cross-fades the label to a "copied!" confirmation.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */

"use client";

import { animate } from "motion";
import { useEffect } from "react";

/** How long the confirmation stays visible (ms). */
const CONFIRM_DURATION = 2000;
/** Cross-fade duration (s). */
const FADE = 0.2;

/**
 * Copies `text` to the clipboard, falling back to a hidden textarea when the
 * async Clipboard API is unavailable (e.g. insecure context).
 *
 * @param {string} text - Text to copy.
 * @returns {Promise<void>} Resolves once copied.
 * @throws {Error} When neither clipboard strategy is available.
 */
async function copyText(text: string): Promise<void> {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const area = document.createElement("textarea");
  area.value = text;
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  const ok = document.execCommand("copy");
  area.remove();
  if (!ok) throw new Error("Clipboard unavailable");
}

/**
 * Wires every copy button inside the footer.
 *
 * Side effects: a single delegated click listener on `document`.
 *
 * @returns {null} Renders nothing.
 * @example
 * <CopyToClipboard />
 */
export function CopyToClipboard(): null {
  useEffect(() => {
    const timers = new WeakMap<HTMLButtonElement, number>();
    const onClick = (e: MouseEvent) => {
      const button = (e.target as Element | null)?.closest<HTMLButtonElement>("footer button[aria-live='polite']");
      if (!button) return;
      const value = button.getAttribute("aria-label") ?? "";
      const [label, confirm] = Array.from(button.querySelectorAll<HTMLSpanElement>("span[style*='grid-area']"));
      if (!label || !confirm) return;
      copyText(value)
        .then(() => {
          animate(label, { opacity: 0 }, { duration: FADE });
          animate(confirm, { opacity: 1 }, { duration: FADE });
          window.clearTimeout(timers.get(button));
          timers.set(
            button,
            window.setTimeout(() => {
              animate(label, { opacity: 1 }, { duration: FADE });
              animate(confirm, { opacity: 0 }, { duration: FADE });
            }, CONFIRM_DURATION),
          );
        })
        .catch(() => undefined);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
