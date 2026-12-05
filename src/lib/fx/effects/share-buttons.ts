/**
 * @file share-buttons.ts
 * @description "Share this project / article" buttons (`[role=button]
 *              [aria-label^='Share on ']`). Server-rendered icons get the
 *              original component's behaviour: open the network's share
 *              dialog for the current URL, spring scale on hover (×1.2) and
 *              focus (×1.05 + focus ring), keyboard activation.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */

import { animate } from "motion";
import type { Cleanup } from "../types";

/** Spring used by the original component for hover / focus. */
const SPRING = { type: "spring", stiffness: 500, damping: 30 } as const;

/**
 * Builds the share-dialog URL for a network.
 *
 * @param {string} network - Network name as it appears in the aria-label (e.g. "Twitter").
 * @param {string} url - Page URL to share.
 * @returns {{ href: string; features: string } | null} Popup target, or `null` for unknown networks.
 * @example
 * shareTarget("LinkedIn", location.href);
 */
export function shareTarget(network: string, url: string): { href: string; features: string } | null {
  const u = encodeURIComponent(url);
  const small = "height=400,width=400,left=100,top=100,resizable=yes,scrollbars=yes,status=yes";
  switch (network) {
    case "Twitter":
      return { href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(`Share it on Twitter: ${url}`)}`, features: "height=700,width=700,left=0,top=0,resizable=yes,scrollbars=yes,status=yes" };
    case "Facebook":
      return { href: `https://www.facebook.com/sharer/sharer.php?u=${u}&quote=${encodeURIComponent(`Share it on Facebook: ${url}`)}`, features: small };
    case "LinkedIn":
      return { href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, features: small };
    case "Reddit":
      return { href: `https://reddit.com/submit?url=${u}&title=${encodeURIComponent(`Share it on Reddit: ${url}`)}`, features: "height=600,width=800,left=100,top=100,resizable=yes,scrollbars=yes,status=yes" };
    case "WhatsApp":
      return { href: `https://wa.me/?text=${encodeURIComponent(`Share it on WhatsApp: ${url}`)}`, features: "height=600,width=400,left=100,top=100,resizable=yes,scrollbars=yes,status=yes" };
    case "Telegram":
      return { href: `https://t.me/share/url?url=${u}&text=${encodeURIComponent(`Share it on Telegram: ${url}`)}`, features: "height=600,width=400,left=100,top=100,resizable=yes,scrollbars=yes,status=yes" };
    case "Pinterest":
      return { href: `https://pinterest.com/pin/create/button/?url=${u}&description=${encodeURIComponent(`Share it on Pinterest: ${url}`)}`, features: "height=600,width=750,left=100,top=100,resizable=yes,scrollbars=yes,status=yes" };
    default:
      return null;
  }
}

/**
 * Wires every share button inside `root`.
 *
 * @param {ParentNode} root - Subtree to scan.
 * @param {boolean} reduced - Reduced motion: skip the scale animations.
 * @returns {Cleanup} Removes listeners.
 * @example
 * const stop = initShareButtons(document, false);
 */
export function initShareButtons(root: ParentNode, reduced: boolean): Cleanup {
  const cleanups: Cleanup[] = [];
  root.querySelectorAll<HTMLElement>("[role='button'][aria-label^='Share on ']").forEach((btn) => {
    const network = (btn.getAttribute("aria-label") ?? "").replace("Share on ", "");
    const inner = btn.firstElementChild as HTMLElement | null;
    const scaleTo = (scale: number, ring = false) => {
      if (!inner || reduced) return;
      animate(inner, { scale }, SPRING);
      inner.style.boxShadow = ring ? "0 0 0 3px rgba(66, 153, 225, 0.5)" : "";
    };
    const share = () => {
      const target = shareTarget(network, window.location.href);
      if (!target) return;
      window.open(target.href, "_blank", target.features)?.blur();
      window.focus();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        share();
      }
    };
    const onEnter = () => scaleTo(1.2);
    const onLeave = () => scaleTo(1);
    const onFocus = () => scaleTo(1.05, true);
    const onBlur = () => scaleTo(1);
    btn.style.cursor = "pointer";
    btn.addEventListener("click", share);
    btn.addEventListener("keydown", onKey);
    inner?.addEventListener("pointerenter", onEnter);
    inner?.addEventListener("pointerleave", onLeave);
    btn.addEventListener("focus", onFocus);
    btn.addEventListener("blur", onBlur);
    cleanups.push(() => {
      btn.removeEventListener("click", share);
      btn.removeEventListener("keydown", onKey);
      inner?.removeEventListener("pointerenter", onEnter);
      inner?.removeEventListener("pointerleave", onLeave);
      btn.removeEventListener("focus", onFocus);
      btn.removeEventListener("blur", onBlur);
    });
  });
  return () => cleanups.forEach((c) => c());
}
