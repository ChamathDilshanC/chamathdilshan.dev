/**
 * @file ExpiryLabel.tsx
 * @description The expiry line of one credential card, checked against the
 *              visitor's clock (the page itself is static).
 * @author ChamathDilshanC
 * @created 2026-12-08
 * @lastModified 2026-12-08
 */

"use client";

import { useSyncExternalStore } from "react";
import { CREDENTIAL_LABELS, currentMonth, formatMonth, isExpired } from "@/lib/credentials";

/** The month never changes while the page is open often enough to need a subscription. */
const subscribe = () => () => {};

/**
 * Expiry of a credential. The server renders the neutral "Expires …" text,
 * because a static page cannot know today's date; in the browser it turns
 * into "Expired …" (and marks itself) once the month has passed.
 *
 * @param props.expiresOn - "YYYY-MM", or null when it does not expire.
 * @returns The label.
 * @example
 * <ExpiryLabel expiresOn="2029-03" />
 */
export function ExpiryLabel({ expiresOn }: { expiresOn: string | null }): React.JSX.Element {
  // null on the server and during hydration, the current month afterwards.
  const month = useSyncExternalStore(subscribe, currentMonth, () => null);
  if (expiresOn === null) return <span className="cred-expiry">{CREDENTIAL_LABELS.noExpiry}</span>;
  const expired = month !== null && isExpired(expiresOn, month);
  return (
    <span className="cred-expiry" data-expired={expired || undefined}>
      {expired ? CREDENTIAL_LABELS.expired : CREDENTIAL_LABELS.expires} <time dateTime={expiresOn}>{formatMonth(expiresOn)}</time>
    </span>
  );
}
