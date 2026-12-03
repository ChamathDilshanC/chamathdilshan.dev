/**
 * @file contact.ts
 * @description Contact form validation and the mailto hand-off. Phase 01 has
 * no message endpoint, so the form never claims to "send": it validates the
 * fields, then opens the visitor's own email app with the message filled in.
 * Phase 02 can replace `buildMailto` with a POST to the backend.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-03
 */

export interface ContactFields {
  name: string;
  email: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactFields, string>>;

/** Deliberately permissive: one @, a dot in the domain, no spaces. */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const MESSAGE_MIN = 10;
export const MESSAGE_MAX = 4000;

/**
 * Validates the contact form.
 *
 * @param fields - Raw field values.
 * @returns Field-keyed error messages; empty when the form is valid.
 */
export function validateContact(fields: ContactFields): ContactErrors {
  const errors: ContactErrors = {};
  const name = fields.name.trim();
  const email = fields.email.trim();
  const message = fields.message.trim();

  if (!name) errors.name = "Please enter your name.";
  else if (name.length > 100) errors.name = "Please keep your name under 100 characters.";

  if (!email) errors.email = "Please enter your email address.";
  else if (!EMAIL.test(email)) errors.email = "Please enter a valid email address, like name@example.com.";

  if (!message) errors.message = "Please write a message.";
  else if (message.length < MESSAGE_MIN) errors.message = `Please write at least ${MESSAGE_MIN} characters.`;
  else if (message.length > MESSAGE_MAX) errors.message = `Please keep your message under ${MESSAGE_MAX} characters.`;

  return errors;
}

/**
 * Builds a mailto: URL that opens the visitor's email app with a subject and
 * body prefilled. Values are percent-encoded, so line breaks and symbols in
 * the message survive intact.
 */
export function buildMailto(to: string, fields: ContactFields): string {
  const subject = `Portfolio enquiry from ${fields.name.trim()}`;
  const body = `${fields.message.trim()}\n\n— ${fields.name.trim()}\n${fields.email.trim()}`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
