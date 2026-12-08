/**
 * @file site-toast.ts
 * @description Toasts on the public site, loaded on demand: goey-toast (with
 *              Sonner and Framer Motion) is downloaded the first time a toast
 *              is shown, or once the page is idle, never on the critical path.
 * @author ChamathDilshanC
 * @created 2026-12-08
 * @lastModified 2026-12-08
 */

import type { toast as Toast } from "@/lib/toast";

/** The toast API of `@/lib/toast`, the same one the admin uses. */
export type SiteToast = typeof Toast;

/**
 * `timing.displayDuration` for a toast that must stay open until the visitor
 * acts (a question). goey-toast collapses an expanded toast after
 * `displayDuration` (4 s by default; `duration` does not apply to toasts with
 * a description), and `Infinity` would fire at once, as browsers treat it as
 * a 0 ms timeout: this is the longest delay a browser timer accepts (~24 days).
 */
export const UNTIL_DISMISSED = 2_147_483_647;

const listeners = new Set<() => void>();
let wanted = false;
let markMounted: () => void = () => undefined;
const mounted = new Promise<void>((resolve) => (markMounted = resolve));

/**
 * Asks `SiteToasts` (mounted in the site chrome) to render the toaster.
 * Called by `siteToast()` and once the page is idle; safe to call again.
 */
export function requestToaster(): void {
  if (wanted) return;
  wanted = true;
  listeners.forEach((listener) => listener());
}

/**
 * Store for `useSyncExternalStore`: whether the toaster should be rendered.
 *
 * @param listener - Called when `requestToaster()` first runs.
 * @returns Unsubscribe.
 */
export function subscribeToaster(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** @returns Whether the toaster has been asked for. */
export function toasterWanted(): boolean {
  return wanted;
}

/** Called by the toaster once it is on the page, so queued toasts can show. */
export function toasterMounted(): void {
  markMounted();
}

/**
 * Resolves to the toast API once the toaster is on the page. A toast shown
 * before the toaster mounts would be lost, so every caller waits here.
 *
 * @returns The `toast` helpers of `@/lib/toast`.
 * @example
 * const toast = await siteToast();
 * toast.success("Message sent");
 */
export async function siteToast(): Promise<SiteToast> {
  requestToaster();
  const [{ toast }] = await Promise.all([import("@/lib/toast"), mounted]);
  return toast;
}
