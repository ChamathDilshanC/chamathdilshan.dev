/**
 * @file SiteToasts.tsx
 * @description The public site's toasts: mounts the goey-toast toaster on
 *              demand and asks new visitors for their cookie choice.
 * @author ChamathDilshanC
 * @created 2026-12-08
 * @lastModified 2026-12-08
 */

"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";
import { greetingSettled, isChristmasSeason } from "@/lib/christmas";
import { type ConsentChoice, readConsent, saveConsent } from "@/lib/consent";
import { siteToast, subscribeToaster, toasterWanted, UNTIL_DISMISSED } from "@/lib/site-toast";

/** goey-toast, Sonner and Framer Motion: downloaded only once a toast is due. */
const SiteToaster = dynamic(() => import("./toaster"), { ssr: false });

/** Toast id of the cookie question. */
const CONSENT_ID = "cookie-consent";

/**
 * How long the cookie question waits for the Christmas greeting to close
 * before showing anyway (the greeting closes itself after 8–15 s).
 */
const GREETING_WAIT_MS = 16_000;

/**
 * Body of the cookie toast: what is asked, a link to the privacy policy and
 * two equal buttons, so declining is as easy as accepting.
 *
 * @param props.onChoose - Called with the visitor's choice.
 * @returns The toast's body.
 */
function ConsentBody({ onChoose }: { onChoose: (choice: ConsentChoice) => void }): React.JSX.Element {
  return (
    <span className="cookie-consent">
      <span className="cookie-consent__text">
        No advertising or tracking cookies here. May the site count your visit anonymously, without cookies, to learn
        what people read? <Link href="/privacy-policy">Privacy policy</Link>
      </span>
      <span className="cookie-consent__actions">
        <button type="button" className="cookie-consent__button" onClick={() => onChoose("declined")}>
          Decline
        </button>
        <button
          type="button"
          className="cookie-consent__button cookie-consent__button--accept"
          onClick={() => onChoose("accepted")}
        >
          Accept
        </button>
      </span>
    </span>
  );
}

/**
 * Asks for the visitor's cookie choice, unless they already gave it. In
 * December it waits for the Christmas greeting to close first, so two toasts
 * never compete for the visitor's first seconds. Closing the toast without
 * choosing leaves the question for the next visit; nothing is counted
 * meanwhile.
 */
async function askForConsent(): Promise<void> {
  if (readConsent()) return;
  if (isChristmasSeason()) {
    await Promise.race([greetingSettled, new Promise((resolve) => window.setTimeout(resolve, GREETING_WAIT_MS))]);
  }
  const toast = await siteToast();
  const choose = (choice: ConsentChoice) => {
    saveConsent(choice);
    toast.dismiss(CONSENT_ID);
  };
  toast.info("Cookies & privacy", {
    id: CONSENT_ID,
    description: <ConsentBody onChoose={choose} />,
    timing: { displayDuration: UNTIL_DISMISSED },
    classNames: { wrapper: "cookie-consent-toast" },
  });
}

/**
 * Toasts on the public site. Client-only; renders nothing until a toast is
 * due: a call to `siteToast()` (the contact form, the Christmas greeting) or
 * the cookie question, asked once the page has loaded and the browser is
 * idle, so it never competes with the page's own loading. Takes no props.
 *
 * State: whether the toaster is wanted (`@/lib/site-toast` store).
 *
 * @returns The lazily loaded toaster, or nothing.
 */
export function SiteToasts(): React.JSX.Element | null {
  const wanted = useSyncExternalStore(subscribeToaster, toasterWanted, () => false);

  useEffect(() => {
    let idleId: number | undefined;
    let timerId: number | undefined;
    const ask = () => void askForConsent();
    const whenIdle = () => {
      // Safari has no requestIdleCallback.
      if (typeof window.requestIdleCallback === "function") idleId = window.requestIdleCallback(ask, { timeout: 4000 });
      else timerId = setTimeout(ask, 1500) as unknown as number;
    };
    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });
    return () => {
      window.removeEventListener("load", whenIdle);
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timerId !== undefined) clearTimeout(timerId);
    };
  }, []);

  return wanted ? <SiteToaster /> : null;
}
