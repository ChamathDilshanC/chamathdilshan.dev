/**
 * @file return-focus.ts
 * @description Radix returns focus to a dialog's trigger. The admin opens its
 * dialogs from state, with no trigger, so this remembers what had focus.
 *
 * @author ChamathDilshanC
 * @created 2026-12-05
 * @lastModified 2026-12-05
 */
"use client";

import { useRef } from "react";

type FocusEvent = { defaultPrevented: boolean; preventDefault: () => void };

/**
 * State: the element focused when the dialog content mounted.
 *
 * @returns Handlers for the content's `onOpenAutoFocus` and `onCloseAutoFocus`,
 * each running the caller's own handler first.
 * @example <DialogPrimitive.Content {...useReturnFocus(props)} />
 */
export function useReturnFocus<E extends FocusEvent>(handlers: { onOpenAutoFocus?: (event: E) => void; onCloseAutoFocus?: (event: E) => void }) {
  const opener = useRef<HTMLElement | null>(null);
  return {
    onOpenAutoFocus: (event: E) => {
      // Called before focus moves into the dialog.
      opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      handlers.onOpenAutoFocus?.(event);
    },
    onCloseAutoFocus: (event: E) => {
      handlers.onCloseAutoFocus?.(event);
      // A deleted row takes its button with it; leave those to the browser.
      if (event.defaultPrevented || !opener.current?.isConnected) return;
      event.preventDefault();
      opener.current.focus();
    },
  };
}
