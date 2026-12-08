/**
 * @file consent.ts
 * @description The visitor's cookie and statistics choice, kept in local
 *              storage. Asked once by the cookie toast; read by the
 *              analytics before anything is sent.
 * @author ChamathDilshanC
 * @created 2026-12-08
 * @lastModified 2026-12-08
 */

/** Local-storage key holding the choice. */
export const CONSENT_KEY = "cookie-consent";

/**
 * Raise when what the site stores changes enough to ask again: an older
 * stored choice then counts as no choice.
 */
export const CONSENT_VERSION = 1;

/** "accepted": statistics allowed; "declined": only what the site needs to work. */
export type ConsentChoice = "accepted" | "declined";

interface StoredConsent {
  choice: ConsentChoice;
  version: number;
  /** ISO time of the choice. */
  at: string;
}

/**
 * Parses a stored choice. Anything unreadable, unknown or from an older
 * consent version counts as no choice, so the visitor is asked again.
 *
 * @param raw - The stored string, or `null`.
 * @returns The choice, or `null` when there is none.
 * @example parseConsent('{"choice":"declined","version":1,"at":"…"}') // "declined"
 */
export function parseConsent(raw: string | null): ConsentChoice | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as Partial<StoredConsent>;
    if (value.version !== CONSENT_VERSION) return null;
    return value.choice === "accepted" || value.choice === "declined" ? value.choice : null;
  } catch {
    return null;
  }
}

/**
 * Reads the visitor's choice; blocked storage (private mode) counts as none.
 *
 * @returns The choice, or `null` when the visitor has not chosen yet.
 */
export function readConsent(): ConsentChoice | null {
  try {
    return parseConsent(window.localStorage.getItem(CONSENT_KEY));
  } catch {
    return null;
  }
}

/**
 * Saves the visitor's choice. Where storage is blocked it lasts for this
 * page view only.
 *
 * @param choice - What the visitor picked.
 * @param now - The time of the choice (for tests).
 */
export function saveConsent(choice: ConsentChoice, now: Date = new Date()): void {
  const value: StoredConsent = { choice, version: CONSENT_VERSION, at: now.toISOString() };
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(value));
  } catch {
    // Nothing to do: the toast asks again on the next visit.
  }
}
