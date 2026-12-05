/**
 * @file toaster.tsx
 * @description Toast container (goey-toast) mounted by the admin layout.
 * @author ChamathDilshanC
 * @created 2026-11-05
 * @lastModified 2026-12-05
 */

"use client";

import { GooeyToaster } from "goey-toast";
import "goey-toast/styles.css";

/** Gooey, morphing toasts (goey-toast). Trigger them with `toast` from `@/lib/toast`. */
export function Toaster() {
  return <GooeyToaster position="bottom-right" theme="dark" offset="24px" closeButton="top-right" showTimestamp={false} />;
}
