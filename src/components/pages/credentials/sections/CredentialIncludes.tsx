/**
 * @file CredentialIncludes.tsx
 * @description The certificates included in a credential (e.g. the courses
 *              behind an AWS badge), as a collapsible list inside its card.
 * @author ChamathDilshanC
 * @created 2026-12-08
 * @lastModified 2026-12-08
 */

import type { CredentialInclude } from "@/content/contracts";
import { CREDENTIAL_LABELS, formatMonth } from "@/lib/credentials";
import { CertificateViewer } from "./CertificateViewer";

/**
 * A native `<details>` list, closed at first so cards keep their height: no
 * JavaScript to open it, and the titles stay in the HTML for search engines.
 * Each entry can open its certificate (`CertificateViewer`) or, without a
 * picture, link to its verification page.
 *
 * @param props.items - The included certificates, in order.
 * @param props.issuedOn - The credential's own month: an entry's month is only
 * shown when it differs, so a list earned in one month is not repetitive.
 * @returns The list, or nothing when there are no entries.
 * @example
 * <CredentialIncludes items={credential.includes} issuedOn={credential.issuedOn} />
 */
export function CredentialIncludes({ items, issuedOn }: { items: CredentialInclude[]; issuedOn: string }): React.JSX.Element | null {
  if (items.length === 0) return null;
  return (
    <details className="cred-includes">
      <summary className="cred-includes-toggle">
        <span>{CREDENTIAL_LABELS.includes(items.length)}</span>
        <span className="cred-includes-icon" aria-hidden="true" />
      </summary>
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
              <CertificateViewer src={item.image} title={item.title} />
            ) : item.url ? (
              <a className="cred-include-view" href={item.url} target="_blank" rel="noopener noreferrer" aria-label={`${CREDENTIAL_LABELS.verify} ${item.title} (opens in a new tab)`}>
                {CREDENTIAL_LABELS.verify}
                <span aria-hidden="true"> ↗</span>
              </a>
            ) : null}
          </li>
        ))}
      </ol>
    </details>
  );
}
