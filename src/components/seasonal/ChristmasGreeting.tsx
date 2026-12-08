/**
 * @file ChristmasGreeting.tsx
 * @description The season's "Merry Christmas" toast, centred at the top of
 *              the page with an animation. While the browser blocks sound,
 *              clicking it starts the Christmas music; it then shows on
 *              every page load, refreshes included.
 * @author ChamathDilshanC
 * @created 2026-12-08
 * @lastModified 2026-12-08
 */

"use client";

import { DotLottieWorkerReact } from "@lottiefiles/dotlottie-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { CHRISTMAS_ASSETS, GREETING_STORAGE_KEY, LOTTIE_WORKER_ID, markGreetingSettled } from "@/lib/christmas";
import { siteToast } from "@/lib/site-toast";

/** Toast id, so the greeting can be updated and closed later. */
const GREETING_ID = "christmas-greeting";

/**
 * Where the music stands when the greeting appears:
 * - `blocked`: the browser is waiting for an interaction before sound;
 * - `playing`: autoplay was allowed and the music is on;
 * - `muted`: the visitor muted the music on an earlier visit.
 */
export type MusicState = "blocked" | "playing" | "muted";

/** What the greeting says in each state. */
const COPY: Record<MusicState, { text: string; duration: number; action: boolean }> = {
  blocked: { text: "Tap here to play some festive music.", duration: 15_000, action: true },
  playing: { text: "Festive music is on. The music button mutes it.", duration: 8_000, action: false },
  muted: { text: "Wishing you a joyful season.", duration: 10_000, action: true },
};

/**
 * Body of the greeting toast: the animation and one line of text. Rendered
 * by the toaster, client-only. Shows a still frame under reduced motion.
 *
 * @param props.text - The line under the animation.
 * @returns The greeting's body.
 */
function GreetingBody({ text }: { text: string }): React.JSX.Element {
  const reduced = useReducedMotion();
  return (
    <span className="christmas-greeting">
      <span className="christmas-greeting__animation" aria-hidden>
        <DotLottieWorkerReact src={CHRISTMAS_ASSETS.greeting} workerId={LOTTIE_WORKER_ID} loop autoplay={!reduced} />
      </span>
      <span className="christmas-greeting__text">{text}</span>
    </span>
  );
}

/**
 * Whether the greeting was already shown in this browser session, and marks
 * it as shown. Blocked storage counts as not shown (it then shows per page load).
 *
 * @returns `true` when it should not show again.
 */
function shownThisSession(): boolean {
  try {
    if (window.sessionStorage.getItem(GREETING_STORAGE_KEY)) return true;
    window.sessionStorage.setItem(GREETING_STORAGE_KEY, "shown");
  } catch {
    // Storage blocked: show it.
  }
  return false;
}

/** Controls for a greeting on screen. */
export interface Greeting {
  /** The music has started: thank the visitor and close the greeting. */
  started: () => void;
}

/**
 * Shows the greeting toast. While the browser blocks sound it shows on every
 * page load, refreshes included: its "Play music" button is then the only
 * way to hear the music. Otherwise (music playing, or muted by the visitor)
 * it shows once per browser session, so it does not nag.
 *
 * @param state - Where the music stands; picks the text and the button.
 * @param onPlay - Starts the music (unmuting it if the visitor had muted
 * it). Called by the "Play music" button, a genuine click, so the browser
 * allows the sound.
 * @returns Controls for the toast, or `null` when it was not shown.
 * @example
 * const greeting = await showChristmasGreeting("blocked", () => play());
 * greeting?.started();
 */
export async function showChristmasGreeting(state: MusicState, onPlay: () => void): Promise<Greeting | null> {
  // Always mark the session, so a later page with the music on stays quiet.
  const shown = shownThisSession();
  if (shown && state !== "blocked") {
    markGreetingSettled();
    return null;
  }
  const toast = await siteToast();
  const copy = COPY[state];
  let closed = false;
  const settle = () => {
    closed = true;
    markGreetingSettled();
  };
  toast.show("Merry Christmas!", {
    id: GREETING_ID,
    description: <GreetingBody text={copy.text} />,
    // How long the toast stays open (goey-toast ignores `duration` for a
    // toast with a body). Hovering it pauses the countdown.
    timing: { displayDuration: copy.duration },
    action: copy.action ? { label: "Play music", onClick: onPlay, successLabel: "Playing" } : undefined,
    classNames: { wrapper: "christmas-greeting-toast" },
    onDismiss: settle,
    onAutoClose: settle,
  });
  return {
    started: () => {
      if (closed) return;
      toast.update(GREETING_ID, {
        type: "success",
        description: <GreetingBody text="Enjoy the music. The music button mutes it." />,
        action: undefined,
      });
      window.setTimeout(() => toast.dismiss(GREETING_ID), 3_000);
    },
  };
}
