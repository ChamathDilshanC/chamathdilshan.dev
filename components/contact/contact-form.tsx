/**
 * @file contact-form.tsx
 * @description Underline-only contact form (reference "Contact"). Validates
 * on submit, announces errors, moves focus to the first invalid field, then
 * opens the visitor's email app via mailto. It never reports a message as
 * sent, because this site does not send anything itself.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-04
 */
"use client";

import Link from "next/link";
import { useId, useRef, useState, type FormEvent } from "react";
import { DoubleArrow } from "@/components/ui/icons";
import { buildMailto, MESSAGE_MAX, validateContact, type ContactErrors, type ContactFields } from "@/lib/contact";
import { cn } from "@/lib/utils";

const FIELDS: Array<{ key: keyof ContactFields; label: string; type?: string; autoComplete: string }> = [
  { key: "name", label: "Your name", autoComplete: "name" },
  { key: "email", label: "Your email", type: "email", autoComplete: "email" },
  { key: "message", label: "Message", autoComplete: "off" },
];

export function ContactForm({ email }: { email: string }) {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<"idle" | "opened">("idle");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const fields: ContactFields = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      message: String(data.get("message") ?? ""),
    };
    const found = validateContact(fields);
    setErrors(found);
    const firstInvalid = FIELDS.find((field) => found[field.key]);
    if (firstInvalid) {
      setStatus("idle");
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid.key}"]`)?.focus();
      return;
    }
    window.dispatchEvent(new Event("portfolio:contact"));
    window.location.href = buildMailto(email, fields);
    setStatus("opened");
  };

  const fieldClass =
    "peer w-full border-b border-white/25 bg-transparent px-1.5 pt-6 pb-3 text-[1.125rem] font-semibold tracking-[-0.04em] text-white outline-none placeholder:text-transparent focus:border-lime aria-invalid:border-[#ff8a8a]";

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} className="mt-10" aria-describedby={`${id}-note`}>
      <div className="space-y-6">
        {FIELDS.map((field) => {
          const error = errors[field.key];
          const inputId = `${id}-${field.key}`;
          const errorId = `${inputId}-error`;
          const shared = {
            id: inputId,
            name: field.key,
            autoComplete: field.autoComplete,
            required: true,
            placeholder: field.label,
            "aria-invalid": error ? true : undefined,
            "aria-describedby": error ? errorId : undefined,
            className: fieldClass,
          };
          return (
            <div key={field.key} className="relative">
              {field.key === "message" ? (
                <textarea {...shared} rows={4} maxLength={MESSAGE_MAX} className={cn(fieldClass, "resize-y")} />
              ) : (
                <input {...shared} type={field.type ?? "text"} />
              )}
              {/* Floating label: sits in the field like a placeholder, rises on focus or input. */}
              <label
                htmlFor={inputId}
                className="pointer-events-none absolute top-6 left-1.5 origin-left text-[1.125rem] font-semibold tracking-[-0.04em] text-white/75 uppercase transition-transform duration-300 ease-editorial peer-focus:-translate-y-6 peer-focus:scale-75 peer-[:not(:placeholder-shown)]:-translate-y-6 peer-[:not(:placeholder-shown)]:scale-75"
              >
                {field.label}
              </label>
              {error ? (
                <p id={errorId} className="mt-2 text-small font-semibold text-[#ff8a8a]">
                  {error}
                </p>
              ) : null}
            </div>
          );
        })}
      </div>

      <div className="mt-12 flex flex-wrap items-center gap-6">
        <button type="submit" className="btn-highlight roll-host text-[1.5rem]" data-tone="lime">
          Write email <DoubleArrow />
        </button>
        <p id={`${id}-note`} className="max-w-[22rem] text-small font-semibold text-white/80">
          Opens your email app with this message — nothing is sent from this site. See the{" "}
          <Link href="/privacy-policy" className="text-lime underline-offset-2 hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
      </div>

      <p role="status" aria-live="polite" className="mt-6 min-h-[1.5em] text-small font-semibold text-lime">
        {Object.keys(errors).length > 0
          ? `Please fix ${Object.keys(errors).length === 1 ? "1 field" : `${Object.keys(errors).length} fields`} above.`
          : status === "opened"
            ? `Your email app should now be open with the message ready to send. If it didn't open, write to ${email}.`
            : ""}
      </p>
    </form>
  );
}
