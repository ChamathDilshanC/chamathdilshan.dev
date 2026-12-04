/**
 * @file font-scope.tsx
 * @description Puts the admin font variable on `<html>` while the admin is
 * mounted, so dialogs and menus portalled to `<body>` use the same face.
 *
 * @author ChamathDilshanC
 * @created 2026-12-05
 * @lastModified 2026-12-05
 */
"use client";

import { useEffect } from "react";

/** @param className - The `next/font` variable class to apply and later remove. */
export function FontScope({ className }: { className: string }) {
  useEffect(() => {
    const names = className.split(" ").filter(Boolean);
    document.documentElement.classList.add(...names);
    return () => document.documentElement.classList.remove(...names);
  }, [className]);
  return null;
}
