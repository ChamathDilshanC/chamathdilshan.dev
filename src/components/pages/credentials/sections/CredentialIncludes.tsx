/**
 * @file CredentialIncludes.tsx
 * @description The certificates included in a credential (e.g. the courses
 *              behind an AWS badge): a button in its card that opens them in
 *              a modal dialog, where each certificate can be viewed in turn.
 * @author ChamathDilshanC
 * @created 2026-12-08
 * @lastModified 2026-12-08
 */

"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { CredentialInclude } from "@/content/contracts";
import { CREDENTIAL_LABELS, formatMonth } from "@/lib/credentials";
import { optimizedImage } from "@/lib/media";

/**
 * A button in the card that opens a native modal `<dialog>` with the list,
 * so the card keeps its height and its row stays even. The list is rendered
 * with the page (closed dialogs are hidden), so the titles stay in the HTML
 * for search engines; a certificate's picture downloads only when viewed.
 *
 * In the dialog, "View" shows that certificate in place of the list, with
 * previous / next (also the arrow keys) and a way back. Escape goes back to
 * the list first, then closes; so do a click on the backdrop and the close
 * button. Focus returns to the card's button on close. Entries without a
 * picture link to their verification page instead.
 *
 * State: which certificate is shown (`null`: the list).
 *
 * @param props.items - The included certificates, in order.
 * @param props.title - The credential's title, the dialog's heading.
 * @param props.issuedOn - The credential's month: an entry's month is shown
 * only when it differs, so a list earned in one month is not repetitive.
 * @returns The button and the dialog, or nothing when there are no entries.
 * @example
 * <CredentialIncludes items={c.includes} title={c.title} issuedOn={c.issuedOn} />
 */
export function CredentialIncludes({
  items,
  title,
  issuedOn,
}: {
  items: CredentialInclude[];
  title: string;
  issuedOn: string;
}): React.JSX.Element | null {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [shown, setShown] = useState<number | null>(null);
  const headingId = useId();
  const count = CREDENTIAL_LABELS.includes(items.length);

  // Arrow keys step through the certificates while one is shown.
  useEffect(() => {
    if (shown === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") setShown((i) => (i === null ? i : Math.min(i + 1, items.length - 1)));
      if (event.key === "ArrowLeft") setShown((i) => (i === null ? i : Math.max(i - 1, 0)));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [shown, items.length]);

  if (items.length === 0) return null;
  const current = shown === null ? null : items[shown];

  return (
    <>
      <button
        ref={trigger}
        type="button"
        className="cred-includes-open"
        aria-haspopup="dialog"
        onClick={() => {
          setShown(null);
          dialog.current?.showModal();
        }}
      >
        <span>{count}</span>
        <span className="cred-includes-icon" aria-hidden="true">
          ↗
        </span>
      </button>

      <dialog
        ref={dialog}
        className="cred-includes-dialog"
        data-view={current ? "certificate" : "list"}
        aria-labelledby={headingId}
        // Keeps the smooth-scroll library from scrolling the page underneath.
        data-lenis-prevent=""
        onCancel={(event) => {
          // Escape: from a certificate back to the list, then close.
          if (shown !== null) {
            event.preventDefault();
            setShown(null);
          }
        }}
        onClose={() => {
          setShown(null);
          trigger.current?.focus({ preventScroll: true });
        }}
        // A click on the backdrop lands on the dialog itself, not its content.
        onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
      >
        <header className="cred-includes-head">
          <p className="cred-includes-eyebrow">{count}</p>
          <h2 id={headingId} className="cred-includes-title">
            {title}
          </h2>
          <button type="button" className="cred-includes-close" onClick={() => dialog.current?.close()} aria-label={CREDENTIAL_LABELS.close}>
            <span aria-hidden="true">×</span>
          </button>
        </header>

        {current && shown !== null ? (
          <div className="cred-includes-certificate">
            <figure className="cred-includes-figure">
              {current.image && <img key={current.image} src={optimizedImage(current.image, 1600)} alt={`${current.title} certificate`} decoding="async" />}
              <figcaption>
                <span className="cred-include-index">
                  {String(shown + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                </span>
                {current.title}
              </figcaption>
            </figure>
            <nav className="cred-includes-nav" aria-label={CREDENTIAL_LABELS.certificates}>
              <button type="button" className="cred-include-view" onClick={() => setShown(null)}>
                ← {CREDENTIAL_LABELS.allCertificates}
              </button>
              <span className="cred-includes-steps">
                <button type="button" className="cred-include-view" onClick={() => setShown(shown - 1)} disabled={shown === 0}>
                  {CREDENTIAL_LABELS.previous}
                </button>
                <button type="button" className="cred-include-view" onClick={() => setShown(shown + 1)} disabled={shown === items.length - 1}>
                  {CREDENTIAL_LABELS.next}
                </button>
              </span>
            </nav>
          </div>
        ) : (
          <ol className="cred-includes-list">
            {items.map((item, index) => (
              <li key={`${index}-${item.title}`} className="cred-include">
                <span className="cred-include-index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="cred-include-text">
                  <span className="cred-include-title">{item.title}</span>
                  {item.completedOn && item.completedOn !== issuedOn && (
                    <span className="cred-include-date">
                      {CREDENTIAL_LABELS.completed} <time dateTime={item.completedOn}>{formatMonth(item.completedOn)}</time>
                    </span>
                  )}
                </span>
                {item.image ? (
                  <button type="button" className="cred-include-view" onClick={() => setShown(index)} aria-label={`${CREDENTIAL_LABELS.view}: ${item.title}`}>
                    {CREDENTIAL_LABELS.view}
                  </button>
                ) : item.url ? (
                  <a className="cred-include-view" href={item.url} target="_blank" rel="noopener noreferrer" aria-label={`${CREDENTIAL_LABELS.verify} ${item.title} (opens in a new tab)`}>
                    {CREDENTIAL_LABELS.verify}
                    <span aria-hidden="true"> ↗</span>
                  </a>
                ) : null}
              </li>
            ))}
          </ol>
        )}
      </dialog>
    </>
  );
}
