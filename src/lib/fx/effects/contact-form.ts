/**
 * @file contact-form.ts
 * @description Client behaviour of the contact form (`form[data-framer-form]`)
 *              and its submit button smart component (`framer-2unnL`):
 *              empty-input markers, the Disabled / Default / Loading /
 *              Success / Error button variants, the hover / pressed states
 *              and submission straight to the backend's `/api/contact`
 *              (CORS + trusted origin + per-visitor rate limit), which emails
 *              the owner. The outcome is also announced in a toast.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-08
 */

import { animate } from "motion";
import { ContactError, sendContactMessage, type ContactPayload } from "@/lib/contact";
import { siteToast } from "@/lib/site-toast";
import type { Breakpoint, Cleanup } from "../types";
import { flip, switchVariant } from "./variants";

/** Smart-component id of the submit button. */
const BUTTON = "framer-2unnL";

/** Variant classes of the submit button (from the original component). */
const VARIANT = {
  default: "framer-v-17r62gn",
  disabled: "framer-v-7spl7l",
  error: "framer-v-xq6k6",
  loading: "framer-v-1lbjbnh",
  phone: "framer-v-ywnbn9",
  success: "framer-v-1frbu88",
} as const;
type VariantName = keyof typeof VARIANT;

/** Colour tokens used by the button variants. */
const GREEN = "var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))";
const DARK = "var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))";
const GREY = "var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))";
const RED = "var(--token-e31c0057-6728-430d-a434-213e97779f9f, rgb(255, 0, 0))";
const WHITE = "var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))";
const TEXT_DARK = "var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0))";

/** Button background / opacity per variant (inline motion values in the original). */
const BUTTON_STYLE: Record<VariantName, { background: string; opacity: string }> = {
  default: { background: GREEN, opacity: "1" },
  disabled: { background: GREY, opacity: "0.5" },
  error: { background: RED, opacity: "1" },
  loading: { background: GREEN, opacity: "1" },
  phone: { background: GREEN, opacity: "1" },
  success: { background: GREEN, opacity: "1" },
};

/** The component's 0.2 s ease-in-out tween, applied through CSS transitions. */
const EASE = "0.2s cubic-bezier(0.44, 0, 0.56, 1)";

/** Spinner mask shared by the Loading variant's spinner layers. */
// A 2px ring drawn inline (replaces the original's mask asset); CSP allows data: images.
const SPINNER_MASK =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Ccircle cx='10' cy='10' r='9' fill='none' stroke='%23000' stroke-width='2'/%3E%3C/svg%3E\") alpha no-repeat center / cover add";

/** Topic sent with every message: the ported form has no topic field. */
const CATEGORY = "Website contact form";

/**
 * Turns the ported form's fields into the backend's contact payload.
 * "Name" is split at the first space; a single name is sent as both parts,
 * because the API requires a last name.
 *
 * @param data - The submitted form data.
 * @returns The payload, or null when a honeypot field was filled in (a bot).
 */
function toPayload(data: FormData): ContactPayload | null {
  const text = (name: string) => String(data.get(name) ?? "").trim();
  // The original form carries several hidden decoy fields; any value means a bot.
  const decoys = ["company", "message", "subject", "title", "description", "feedback", "notes", "details", "remarks", "comments"];
  if (decoys.some((name) => text(name))) return null;
  const [firstName = "", ...rest] = text("Name").split(/\s+/);
  return {
    firstName,
    lastName: rest.join(" ") || firstName,
    email: text("Email"),
    category: CATEGORY,
    message: text("Message"),
    website: text("website"),
  };
}

/**
 * Builds the Loading-variant spinner: a masked conic gradient spinning once
 * per second (linear, endless), as in the original component.
 *
 * @returns {{ el: HTMLElement; stop: () => void }} Spinner element and a stop function.
 */
function createSpinner(): { el: HTMLElement; stop: () => void } {
  const el = document.createElement("div");
  el.className = "framer-g7d7hf";
  el.dataset.framerName = "Spinner";
  el.dataset.fxInserted = "";
  el.style.mask = SPINNER_MASK;
  el.style.webkitMask = SPINNER_MASK;
  const conic = document.createElement("div");
  conic.className = "framer-1sfzp4l";
  conic.style.background = `conic-gradient(from 0deg at 50% 50%, ${DARK} 7.2deg, rgba(5, 6, 9, 0) 360deg)`;
  conic.style.mask = SPINNER_MASK;
  conic.style.webkitMask = SPINNER_MASK;
  const rounding = document.createElement("div");
  rounding.className = "framer-1o4q1dh";
  rounding.style.backgroundColor = DARK;
  rounding.style.borderRadius = "1px";
  rounding.style.transform = "translateX(-50%)";
  conic.appendChild(rounding);
  el.appendChild(conic);
  const spin = animate(conic, { rotate: [0, 360] }, { duration: 1, ease: "linear", repeat: Infinity });
  return { el, stop: () => spin.stop() };
}

/**
 * Wires one form.
 *
 * @param {HTMLFormElement} form - The form element.
 * @param {Breakpoint} bp - Active breakpoint (tablet / phone use the "Phone" idle variant).
 * @returns {Cleanup} Removes listeners and inserted nodes.
 */
function attach(form: HTMLFormElement, bp: Breakpoint): Cleanup {
  const button = form.querySelector<HTMLButtonElement>(`button.${BUTTON}`);
  if (!button) return () => undefined;
  const texts = Array.from(button.querySelectorAll<HTMLElement>("[data-framer-component-type='RichTextContainer']"));
  // "▸▸" icon triangles, coloured through the `--3gcdfe` custom property.
  const triangles = Array.from(button.querySelectorAll<HTMLElement>(".framer-bFwlH"));
  const inputs = Array.from(form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(".framer-form-input"));
  const idle: VariantName = bp === "desktop" ? "default" : "phone";
  let state: "idle" | "pending" | "success" | "error" = "idle";
  let hovered = false;
  let spinner: { el: HTMLElement; stop: () => void } | null = null;

  button.style.transition = `background-color ${EASE}, opacity ${EASE}`;
  texts.forEach((t) => (t.style.transition = `--extracted-1lwpl3i ${EASE}`));

  const current = (): VariantName => {
    const cls = Array.from(button.classList).find((c) => c.startsWith("framer-v-"));
    return (Object.keys(VARIANT) as VariantName[]).find((k) => VARIANT[k] === cls) ?? "disabled";
  };

  /** Applies inline styles of a variant (+ hover overrides of the idle variant). */
  const paint = (v: VariantName) => {
    const hover = hovered && v === "default";
    button.style.backgroundColor = hover ? DARK : BUTTON_STYLE[v].background;
    button.style.opacity = BUTTON_STYLE[v].opacity;
    const color = hover ? GREEN : v === "error" ? WHITE : TEXT_DARK;
    texts.forEach((t) => t.style.setProperty("--extracted-1lwpl3i", color));
    triangles.forEach((t) => t.style.setProperty("--3gcdfe", color));
  };

  const setVariant = (v: VariantName) => {
    const from = current();
    if (from !== v) switchVariant(button, BUTTON, VARIANT[from], VARIANT[v]);
    if (v === "loading" && !spinner) {
      spinner = createSpinner();
      button.prepend(spinner.el);
    } else if (v !== "loading" && spinner) {
      spinner.stop();
      spinner.el.remove();
      spinner = null;
    }
    paint(v);
  };

  /** Maps the form state to a button variant, like Framer's form container. */
  const sync = () => {
    inputs.forEach((i) => i.classList.toggle("framer-form-input-empty", i.value === ""));
    if (state === "pending") return setVariant(bp === "desktop" ? "loading" : "phone");
    if (state === "success") return setVariant("success");
    if (state === "error") return setVariant("error");
    setVariant(form.checkValidity() ? idle : "disabled");
  };

  const onInput = () => {
    if (state === "success" || state === "error") state = "idle";
    sync();
  };

  const onSubmit = async (e: SubmitEvent) => {
    e.preventDefault();
    if (state === "pending" || !form.checkValidity()) return;
    state = "pending";
    sync();
    const payload = toPayload(new FormData(form));
    const api = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/$/, "");
    try {
      // A bot that filled a decoy sees success, and nothing is sent.
      if (payload) await sendContactMessage(`${api}/api/contact`, payload);
      state = "success";
      form.reset();
      void siteToast().then((toast) =>
        toast.success("Message sent", { description: "Thanks for writing. I'll reply by email soon." }),
      );
    } catch (error) {
      state = "error";
      const reason = error instanceof ContactError ? error.message : "Please check your connection and try again.";
      void siteToast().then((toast) => toast.error("Message not sent", { description: reason }));
    }
    sync();
  };

  const toggleClass = (cls: "hover" | "pressed", on: boolean) =>
    flip(button, () => button.classList.toggle(cls, on), { type: "tween", duration: 0.2, ease: [0.44, 0, 0.56, 1] });
  const onEnter = () => {
    hovered = true;
    toggleClass("hover", true);
    paint(current());
  };
  const onLeave = () => {
    hovered = false;
    toggleClass("hover", false);
    toggleClass("pressed", false);
    paint(current());
  };
  const onDown = () => toggleClass("pressed", true);
  const onUp = () => toggleClass("pressed", false);

  // The original swaps the honeypot-guarded submit handler in on hydration.
  form.setAttribute("data-framer-form-hydrated", "");
  form.noValidate = false;
  form.addEventListener("input", onInput);
  form.addEventListener("submit", onSubmit);
  button.addEventListener("pointerenter", onEnter);
  button.addEventListener("pointerleave", onLeave);
  button.addEventListener("pointerdown", onDown);
  button.addEventListener("pointerup", onUp);
  sync();

  return () => {
    form.removeEventListener("input", onInput);
    form.removeEventListener("submit", onSubmit);
    button.removeEventListener("pointerenter", onEnter);
    button.removeEventListener("pointerleave", onLeave);
    button.removeEventListener("pointerdown", onDown);
    button.removeEventListener("pointerup", onUp);
    spinner?.stop();
    spinner?.el.remove();
  };
}

/**
 * Initialises every Framer form inside `root`.
 *
 * @param {ParentNode} root - Subtree to scan.
 * @param {Breakpoint} bp - Active breakpoint.
 * @returns {Cleanup} Detaches every form.
 * @example
 * const stop = initContactForms(document, "desktop");
 */
export function initContactForms(root: ParentNode, bp: Breakpoint): Cleanup {
  const cleanups = Array.from(root.querySelectorAll<HTMLFormElement>("form[data-framer-form]")).map((f) => attach(f, bp));
  return () => cleanups.forEach((c) => c());
}
