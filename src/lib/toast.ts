/**
 * @file toast.ts
 * @description Typed wrappers around goey-toast for client components.
 * @author ChamathDilshanC
 * @created 2026-11-05
 * @lastModified 2026-12-08
 */

import { gooeyToast, type GooeyToastOptions } from "goey-toast";

/** Site look for every toast: near-black blob with a hairline border. */
const look: GooeyToastOptions = {
  fillColor: "#151515",
  borderColor: "rgba(255, 255, 255, 0.14)",
  borderWidth: 1,
  showTimestamp: false,
};

const withLook = (options?: GooeyToastOptions): GooeyToastOptions => ({ ...look, ...options });

/**
 * Toasts (goey-toast). Needs a toaster mounted: the admin layout mounts
 * <Toaster />; on the public site, get this object from `siteToast()`
 * (`@/lib/site-toast`), which loads it on demand. Call only from client code.
 *
 *   toast.success("Saved", { description: "All changes synced." })
 */
export const toast = {
  show: (title: string, options?: GooeyToastOptions) => gooeyToast(title, withLook(options)),
  success: (title: string, options?: GooeyToastOptions) => gooeyToast.success(title, withLook(options)),
  error: (title: string, options?: GooeyToastOptions) => gooeyToast.error(title, withLook(options)),
  warning: (title: string, options?: GooeyToastOptions) => gooeyToast.warning(title, withLook(options)),
  info: (title: string, options?: GooeyToastOptions) => gooeyToast.info(title, withLook(options)),
  promise: gooeyToast.promise,
  update: gooeyToast.update,
  dismiss: gooeyToast.dismiss,
};
