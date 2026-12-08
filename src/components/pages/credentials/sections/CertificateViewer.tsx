/**
 * @file CertificateViewer.tsx
 * @description "View" button of an included certificate on /credentials: opens
 *              the certificate's picture in a modal dialog.
 * @author ChamathDilshanC
 * @created 2026-12-08
 * @lastModified 2026-12-08
 */

"use client";

import { useEffect, useRef, useState } from "react";
import { CREDENTIAL_LABELS } from "@/lib/credentials";
import { optimizedImage } from "@/lib/media";

/**
 * A button that shows a certificate in a native modal `<dialog>`: focus moves
 * into it and back to the button, Escape and a click on the backdrop close
 * it. The dialog (and its image) is only rendered once opened, so a list of
 * certificates downloads nothing until the visitor asks. Client-only.
 *
 * State: whether the dialog is open.
 *
 * @param props.src - Picture of the certificate (Cloudinary upload).
 * @param props.title - The certificate's title, for the caption and labels.
 * @returns The button, and the dialog while it is open.
 * @example
 * <CertificateViewer src={item.image} title={item.title} />
 */
export function CertificateViewer({ src, title }: { src: string; title: string }): React.JSX.Element {
  const dialog = useRef<HTMLDialogElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open && !dialog.current?.open) dialog.current?.showModal();
  }, [open]);

  return (
    <>
      <button ref={button} type="button" className="cred-include-view" onClick={() => setOpen(true)} aria-label={`${CREDENTIAL_LABELS.view}: ${title}`}>
        {CREDENTIAL_LABELS.view}
      </button>
      {open && (
        <dialog
          ref={dialog}
          className="cred-viewer"
          aria-label={title}
          // Keeps the smooth-scroll library from scrolling the page underneath.
          data-lenis-prevent=""
          onClose={() => {
            setOpen(false);
            // The dialog unmounts on close: hand focus back to the button.
            button.current?.focus({ preventScroll: true });
          }}
          // A click on the backdrop lands on the dialog itself, not its content.
          onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
        >
          <figure className="cred-viewer-figure">
            <img src={optimizedImage(src, 1600)} alt={`${title} certificate`} decoding="async" />
            <figcaption>{title}</figcaption>
          </figure>
          <button type="button" className="cred-viewer-close" onClick={() => dialog.current?.close()} aria-label={CREDENTIAL_LABELS.close}>
            <span aria-hidden="true">×</span>
          </button>
        </dialog>
      )}
    </>
  );
}
