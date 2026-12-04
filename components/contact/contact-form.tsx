/**
 * @file contact-form.tsx
 * @description Underline-only contact form (reference "Contact"). Validates on
 * submit, moves focus to the first invalid field, sends the message through
 * the backend and reports success only once the API has accepted it. A hidden
 * honeypot field catches simple bots; rate limits are enforced by the API.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
"use client";

import type { InterfaceText } from "@/content/contracts";
import Link from "next/link";
import { useId, useRef, useState, type FormEvent } from "react";
import { DoubleArrow } from "@/components/ui/icons";
import {
  ContactError,
  EMAIL_MAX,
  MESSAGE_MAX,
  NAME_MAX,
  sendContactMessage,
  validateContact,
  type ContactErrors,
  type ContactFields,
} from "@/lib/contact";
import { cn } from "@/lib/utils";

type FieldKey = Exclude<keyof ContactFields, "category">;

type Words = InterfaceText["contact"];

const FIELDS: Array<{ key: FieldKey; type?: string; autoComplete: string; max: number; half?: boolean }> = [
  { key: "firstName", autoComplete: "given-name", max: NAME_MAX, half: true },
  { key: "lastName", autoComplete: "family-name", max: NAME_MAX, half: true },
  { key: "email", type: "email", autoComplete: "email", max: EMAIL_MAX },
  { key: "message", autoComplete: "off", max: MESSAGE_MAX },
];

const ORDER: Array<keyof ContactFields> = ["firstName", "lastName", "email", "category", "message"];

const fieldClass =
  "peer w-full border-b border-white/25 bg-transparent px-1.5 pt-6 pb-3 text-[1.125rem] font-semibold tracking-[-0.04em] text-white outline-none placeholder:text-transparent focus:border-lime aria-invalid:border-[#ff8a8a]";

const errorClass = "mt-2 text-small font-semibold text-[#ff8a8a]";

interface ContactFormProps {
  /** The form's labels, editable in the CMS. */
  text: Words;
  /** The API's contact URL, or null when no backend is configured. */
  endpoint: string | null;
  /** Shown as the direct alternative. */
  email: string;
  /** Topics, editable in the CMS. */
  categories: string[];
}

export function ContactForm({ endpoint, email, categories, text }: ContactFormProps) {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [failure, setFailure] = useState("");

  const focusFirst = (found: ContactErrors) => {
    const first = ORDER.find((key) => found[key]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const fields: ContactFields = {
      firstName: value("firstName"),
      lastName: value("lastName"),
      email: value("email"),
      category: value("category"),
      message: value("message"),
    };
    const found = validateContact(fields);
    setErrors(found);
    setFailure("");
    if (Object.keys(found).length > 0) {
      setStatus("idle");
      focusFirst(found);
      return;
    }
    if (!endpoint) {
      setFailure("The form is not connected yet. Please write to me by email instead.");
      return;
    }
    setStatus("sending");
    try {
      await sendContactMessage(endpoint, { ...fields, website: value("website") });
      form.reset();
      setStatus("sent");
      window.dispatchEvent(new Event("portfolio:contact"));
    } catch (error) {
      setStatus("idle");
      const problem = error instanceof ContactError ? error : new ContactError("Your message could not be sent. Please try again shortly.");
      setErrors(problem.fields);
      setFailure(problem.message);
      focusFirst(problem.fields);
    }
  };

  const invalid = Object.keys(errors).length;

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} className="relative mt-10" aria-describedby={`${id}-note`}>
      <div className="grid gap-6 m:grid-cols-2">
        {FIELDS.map((field) => {
          const error = errors[field.key];
          const inputId = `${id}-${field.key}`;
          const errorId = `${inputId}-error`;
          const shared = {
            id: inputId,
            name: field.key,
            autoComplete: field.autoComplete,
            required: true,
            maxLength: field.max,
            placeholder: text[field.key],
            "aria-invalid": error ? true : undefined,
            "aria-describedby": error ? errorId : undefined,
            className: fieldClass,
          };
          return (
            <div key={field.key} className={cn("min-w-0", field.half ? "" : "m:col-span-2", field.key === "message" && "order-last")}>
              <div className="relative">
                {field.key === "message" ? (
                  <textarea {...shared} rows={4} className={cn(fieldClass, "resize-y")} />
                ) : (
                  <input {...shared} type={field.type ?? "text"} />
                )}
                {/* Floating label: sits in the field like a placeholder, rises on focus or input. */}
                <label
                  htmlFor={inputId}
                  className="pointer-events-none absolute top-6 left-1.5 origin-left text-[1.125rem] font-semibold tracking-[-0.04em] text-white/75 uppercase transition-transform duration-300 ease-editorial peer-focus:-translate-y-6 peer-focus:scale-75 peer-[:not(:placeholder-shown)]:-translate-y-6 peer-[:not(:placeholder-shown)]:scale-75"
                >
                  {text[field.key]}
                </label>
              </div>
              {error ? (
                <p id={errorId} className={errorClass}>
                  {error}
                </p>
              ) : null}
            </div>
          );
        })}
        <div className="min-w-0 m:col-span-2">
          <label htmlFor={`${id}-category`} className="block px-1.5 text-[0.84375rem] font-semibold tracking-[-0.04em] text-white/75 uppercase">
            {text.topic}
          </label>
          <select
            id={`${id}-category`}
            name="category"
            required
            defaultValue=""
            aria-invalid={errors.category ? true : undefined}
            aria-describedby={errors.category ? `${id}-category-error` : undefined}
            className="w-full border-b border-white/25 bg-transparent px-0.5 pt-2 pb-3 text-[1.125rem] font-semibold tracking-[-0.04em] text-white outline-none focus:border-lime aria-invalid:border-[#ff8a8a] [&>option]:bg-ink [&>option]:text-white"
          >
            <option value="" disabled>
              {text.topicPlaceholder}
            </option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {errors.category ? (
            <p id={`${id}-category-error`} className={errorClass}>
              {errors.category}
            </p>
          ) : null}
        </div>
      </div>

      {/* Honeypot: off screen and out of the tab order, so only bots fill it. */}
      <div aria-hidden="true" className="absolute -left-[200vw] size-px overflow-hidden">
        <label htmlFor={`${id}-website`}>Website</label>
        <input id={`${id}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-12 flex flex-wrap items-center gap-6">
        <button type="submit" disabled={status === "sending"} aria-busy={status === "sending"} className="btn-highlight roll-host text-[1.5rem] disabled:opacity-60" data-tone="lime">
          {status === "sending" ? text.sending : text.submit} <DoubleArrow />
        </button>
        <p id={`${id}-note`} className="max-w-[22rem] text-small font-semibold text-white/80">
          {text.privacyNote}{" "}
          <Link href="/privacy-policy" className="text-lime underline-offset-2 hover:underline">
            {text.privacyLink}
          </Link>
          .
        </p>
      </div>

      <p role="status" aria-live="polite" className="mt-6 min-h-[1.5em] text-small font-semibold text-lime">
        {status === "sent" ? text.success : status === "sending" ? "Sending your message." : ""}
      </p>
      <p role="alert" className={cn("text-small font-semibold text-[#ff8a8a]", !failure && !invalid && "hidden")}>
        {failure || (invalid ? `Please fix ${invalid === 1 ? "1 field" : `${invalid} fields`} above.` : "")}
        {failure && !invalid ? (
          <>
            {" "}
            You can also email{" "}
            <a href={`mailto:${email}`} className="underline underline-offset-2">
              {email}
            </a>
            .
          </>
        ) : null}
      </p>
    </form>
  );
}
