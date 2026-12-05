/**
 * @file contact.ts
 * @description Contact form validation and the browser-side client of the
 * backend's `/api/contact`, which emails the message to the owner. The form
 * reports success only after the API accepts it.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */

export interface ContactFields {
  firstName: string;
  lastName: string;
  email: string;
  category: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactFields, string>>;

export interface ContactPayload extends ContactFields {
  /** Honeypot. People never see it; the API drops anything that fills it in. */
  website: string;
}

/** Deliberately permissive: one @, a dot in the domain, no spaces. The API checks again. */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const NAME_MAX = 100;
export const EMAIL_MAX = 200;
export const MESSAGE_MIN = 10;
export const MESSAGE_MAX = 5000;

const FIELD_NAMES: readonly string[] = ["firstName", "lastName", "email", "category", "message"];

/**
 * Validates the contact form.
 *
 * @param fields - Raw field values.
 * @returns Field-keyed error messages; empty when the form is valid.
 */
export function validateContact(fields: ContactFields): ContactErrors {
  const errors: ContactErrors = {};
  const first = fields.firstName.trim();
  const last = fields.lastName.trim();
  const email = fields.email.trim();
  const message = fields.message.trim();

  if (!first) errors.firstName = "Please enter your first name.";
  else if (first.length > NAME_MAX) errors.firstName = `Please keep your first name under ${NAME_MAX} characters.`;
  if (!last) errors.lastName = "Please enter your last name.";
  else if (last.length > NAME_MAX) errors.lastName = `Please keep your last name under ${NAME_MAX} characters.`;

  if (!email) errors.email = "Please enter your email address.";
  else if (email.length > EMAIL_MAX || !EMAIL.test(email)) errors.email = "Please enter a valid email address, like name@example.com.";

  if (!fields.category.trim()) errors.category = "Please choose a topic.";

  if (!message) errors.message = "Please write a message.";
  else if (message.length < MESSAGE_MIN) errors.message = `Please write at least ${MESSAGE_MIN} characters.`;
  else if (message.length > MESSAGE_MAX) errors.message = `Please keep your message under ${MESSAGE_MAX} characters.`;

  return errors;
}

export class ContactError extends Error {
  constructor(
    message: string,
    /** Fields the API rejected, when it named them. */
    readonly fields: ContactErrors = {},
  ) {
    super(message);
    this.name = "ContactError";
  }
}

/**
 * Turns an API error response into something the form can show.
 *
 * @param status - HTTP status.
 * @param body - Parsed response body, or null.
 * @returns The error to display.
 * @example contactError(429, { detail: "Try again in an hour." }).message
 */
export function contactError(status: number, body: unknown): ContactError {
  const detail = (body as { detail?: unknown } | null)?.detail;
  if (status === 422 && Array.isArray(detail)) {
    const fields: ContactErrors = {};
    for (const item of detail as Array<{ loc?: unknown[] }>) {
      const field = String(item.loc?.at(-1) ?? "");
      if (FIELD_NAMES.includes(field)) fields[field as keyof ContactFields] = "Please check this field.";
    }
    return new ContactError("Some details need another look.", fields);
  }
  if (status === 429 && typeof detail === "string") return new ContactError(detail);
  if (status === 502 && typeof detail === "string") return new ContactError(detail);
  return new ContactError("Your message could not be sent. Please try again shortly.");
}

/**
 * Sends a validated message to the backend.
 *
 * @param endpoint - The API's `/api/contact` URL.
 * @param payload - Trimmed field values and the honeypot.
 * @param fetchImpl - Replaced in tests.
 * @throws {ContactError} When the message was not accepted.
 */
export async function sendContactMessage(endpoint: string, payload: ContactPayload, fetchImpl: typeof fetch = fetch): Promise<void> {
  let response: Response;
  try {
    response = await fetchImpl(endpoint, {
      method: "POST",
      cache: "no-store",
      credentials: "omit",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(20_000),
    });
  } catch {
    throw new ContactError("The server could not be reached. Check your connection and try again.");
  }
  if (response.ok) return;
  throw contactError(response.status, await response.json().catch(() => null));
}
