/**
 * @file toaster.tsx
 * @description Toast containers (goey-toast): bottom right in the admin, top
 *              centre on the public site.
 * @author ChamathDilshanC
 * @created 2026-11-05
 * @lastModified 2026-12-08
 */

"use client";

import { GooeyToaster } from "goey-toast";
import { useEffect } from "react";
import { toasterMounted } from "@/lib/site-toast";
import "goey-toast/styles.css";

/**
 * Gooey, morphing toasts for the admin, bottom right. Trigger them with
 * `toast` from `@/lib/toast`. Sound effects stay off: the admin is a tool.
 */
export function Toaster(): React.JSX.Element {
  return (
    <GooeyToaster
      position="bottom-right"
      theme="dark"
      offset="24px"
      closeButton="top-right"
      showTimestamp={false}
      sound={false}
    />
  );
}

/**
 * The public site's toaster, centred at the top of the screen, clear of the
 * floating music button and Santa at the bottom right. Client-only, loaded
 * lazily by `SiteToasts`; tells `siteToast()` once it is mounted. Toasts are
 * silent: the site may be playing music. goey-toast follows
 * `prefers-reduced-motion` on its own.
 *
 * @returns The toast container.
 */
export default function SiteToaster(): React.JSX.Element {
  useEffect(() => toasterMounted(), []);
  return (
    <GooeyToaster
      position="top-center"
      theme="dark"
      offset="20px"
      closeButton="top-right"
      showTimestamp={false}
      showProgress={false}
      sound={false}
      visibleToasts={3}
    />
  );
}
