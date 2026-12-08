/**
 * @file autoplay.ts
 * @description Starts sound as early as the browser allows: right away when
 *              its autoplay policy permits it, otherwise on the visitor's
 *              first interaction anywhere on the page.
 * @author ChamathDilshanC
 * @created 2026-12-08
 * @lastModified 2026-12-08
 */

/**
 * Events that give a page "user activation", the browser's permission to
 * start sound (HTML spec, activation-triggering input events): a key press,
 * a mouse button press, the end of a touch or pen contact, and the click
 * that follows. A touch only activates the page when it ends (`pointerup`,
 * `touchend`), never on `pointerdown`, so listening for the press alone is
 * not enough on phones. Scrolling and moving the mouse never count.
 */
export const ACTIVATION_EVENTS = ["pointerdown", "pointerup", "touchend", "keydown", "click"] as const;

/** The part of an `HTMLMediaElement` this module drives. */
export interface Playable {
  /** `false` from the moment `play()` is accepted, so it is never called twice. */
  readonly paused: boolean;
  play(): Promise<void>;
}

/** Settings of {@link autoplayWithFallback}. */
export interface AutoplayOptions {
  /** The audio (or video) to start. */
  media: Playable;
  /** Where interactions are heard; `window` in the browser. */
  target: EventTarget;
  /**
   * Whether sound is wanted right now (the visitor did not mute it, the tab
   * is visible). While it is `false`, `attempt()` neither plays nor waits for
   * an interaction: call it again when this may have changed (the tab became
   * visible, the visitor unmuted).
   */
  canPlay: () => boolean;
  /** Interactions to leave alone, e.g. on the mute button, which decides for itself. */
  ignore?: (event: Event) => boolean;
  /** The browser refused to start the sound without an interaction. */
  onBlocked?: () => void;
  /** The sound started. */
  onStarted?: () => void;
}

/**
 * Tries to start `media` now; if the browser blocks it, starts it on the
 * first interaction that the browser accepts. The listeners stay until the
 * sound has really started: an interaction that does not grant permission
 * (the press of a tap, before the finger lifts) leaves them in place for the
 * next one. They listen in the capture phase, so an element that stops an
 * event from bubbling cannot swallow the visitor's first tap, and they only
 * react to genuine input (`isTrusted`): a script's synthetic event never
 * grants permission. A click fires several of these events in a row; once
 * the first one starts the sound, the others see it playing and leave it.
 *
 * No page can play sound before any interaction when the browser forbids it
 * (Chrome allows it for sites a visitor often plays media on, Safari and
 * Firefox per their autoplay setting); this starts it at the first moment the
 * browser does allow.
 *
 * @param options - See {@link AutoplayOptions}.
 * @returns `attempt` (try to start now; resolves to whether it started) and
 * `dispose` (remove the listeners).
 * @example
 * const autoplay = autoplayWithFallback({ media: audio, target: window, canPlay: () => !document.hidden });
 * void autoplay.attempt();
 * // later: autoplay.dispose();
 */
export function autoplayWithFallback(options: AutoplayOptions): { attempt: () => Promise<boolean>; dispose: () => void } {
  const { media, target, canPlay, ignore, onBlocked, onStarted } = options;
  let armed = false;
  let disposed = false;

  const listen = { capture: true, passive: true } as const;

  const disarm = () => {
    if (!armed) return;
    armed = false;
    ACTIVATION_EVENTS.forEach((type) => target.removeEventListener(type, onInteraction, listen));
  };

  const arm = () => {
    if (armed || disposed) return;
    armed = true;
    ACTIVATION_EVENTS.forEach((type) => target.addEventListener(type, onInteraction, listen));
  };

  const attempt = async (): Promise<boolean> => {
    if (disposed || !canPlay()) return false;
    // Already playing, or a play() was accepted and is loading: one sound only.
    if (!media.paused) {
      disarm();
      return true;
    }
    try {
      await media.play();
    } catch (error) {
      // NotAllowedError: no permission yet. Anything else (a pause racing the
      // start, a network hiccup) is retried on the next interaction too.
      if (error instanceof Error && error.name === "NotAllowedError") onBlocked?.();
      arm();
      return false;
    }
    disarm();
    onStarted?.();
    return true;
  };

  function onInteraction(event: Event) {
    if (!event.isTrusted || ignore?.(event)) return;
    // play() must be called synchronously inside the event for Safari.
    void attempt();
  }

  return {
    attempt,
    dispose: () => {
      disposed = true;
      disarm();
    },
  };
}
