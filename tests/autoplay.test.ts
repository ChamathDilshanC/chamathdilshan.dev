/**
 * @file autoplay.test.ts
 * @description Unit tests for autoplayWithFallback: sound starts at once when
 *              the browser allows it, otherwise on the first genuine
 *              interaction that grants permission; it never plays twice and
 *              its listeners go once it has started.
 * @author ChamathDilshanC
 * @created 2026-12-08
 * @lastModified 2026-12-08
 */

import { describe, expect, it, vi } from "vitest";
import { ACTIVATION_EVENTS, autoplayWithFallback } from "@/lib/autoplay";

function blocked(): Error {
  const error = new Error("play() failed because the user didn't interact with the document first.");
  error.name = "NotAllowedError";
  return error;
}

/**
 * A media element whose play() is refused until `allow()` is called. Like a
 * real one, an accepted play() clears `paused` at once.
 */
function media() {
  let allowed = false;
  const sound = {
    paused: true,
    play: vi.fn(() => {
      if (!allowed) return Promise.reject(blocked());
      sound.paused = false;
      return Promise.resolve();
    }),
    allow: () => (allowed = true),
  };
  return sound;
}

/**
 * An event target that delivers events as the browser would. Events made by
 * a script (`new Event()`) are never trusted, so `fire` builds its own.
 */
function target() {
  const listeners = new Map<string, Set<EventListener>>();
  return {
    addEventListener: vi.fn((type: string, listener: EventListener) => {
      if (!listeners.has(type)) listeners.set(type, new Set());
      listeners.get(type)?.add(listener);
    }),
    removeEventListener: vi.fn((type: string, listener: EventListener) => listeners.get(type)?.delete(listener)),
    dispatchEvent: () => true,
    fire(type: string, isTrusted = true) {
      const event = { type, isTrusted, target: null } as unknown as Event;
      [...(listeners.get(type) ?? [])].forEach((listener) => listener(event));
    },
    count: () => [...listeners.values()].reduce((sum, set) => sum + set.size, 0),
  };
}

async function settle(): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 0));
}

describe("autoplayWithFallback", () => {
  it("starts right away when the browser allows it and listens for nothing", async () => {
    const sound = media();
    sound.allow();
    const on = target();
    const onStarted = vi.fn();

    const autoplay = autoplayWithFallback({ media: sound, target: on, canPlay: () => true, onStarted });
    expect(await autoplay.attempt()).toBe(true);
    expect(onStarted).toHaveBeenCalledOnce();
    expect(on.addEventListener).not.toHaveBeenCalled();
  });

  it("waits for an interaction when blocked, and keeps waiting until one is accepted", async () => {
    const sound = media();
    const on = target();
    const onBlocked = vi.fn();
    const onStarted = vi.fn();

    const autoplay = autoplayWithFallback({ media: sound, target: on, canPlay: () => true, onBlocked, onStarted });
    expect(await autoplay.attempt()).toBe(false);
    expect(onBlocked).toHaveBeenCalledOnce();

    // The press of a tap does not grant permission yet: still waiting.
    on.fire("pointerdown");
    await settle();
    expect(onStarted).not.toHaveBeenCalled();

    // The finger lifts: now the browser allows sound.
    sound.allow();
    on.fire("touchend");
    await settle();
    expect(onStarted).toHaveBeenCalledOnce();
    expect(on.count()).toBe(0);
  });

  it("ignores synthetic events: only genuine input can start the sound", async () => {
    const sound = media();
    const on = target();
    await autoplayWithFallback({ media: sound, target: on, canPlay: () => true }).attempt();
    sound.allow();
    on.fire("click", false);
    await settle();
    expect(sound.play).toHaveBeenCalledOnce();
    on.fire("click");
    await settle();
    expect(sound.play).toHaveBeenCalledTimes(2);
  });

  it("calls play() once for the several events of one click", async () => {
    const sound = media();
    const on = target();
    await autoplayWithFallback({ media: sound, target: on, canPlay: () => true }).attempt();
    sound.allow();
    // One mouse click: pointerdown, pointerup, click, in the same task.
    on.fire("pointerdown");
    on.fire("pointerup");
    on.fire("click");
    await settle();
    expect(sound.play).toHaveBeenCalledTimes(2); // the blocked try on load, then one
  });

  it("never calls play() again while already playing", async () => {
    const sound = media();
    sound.allow();
    const autoplay = autoplayWithFallback({ media: sound, target: target(), canPlay: () => true });
    await autoplay.attempt();
    expect(await autoplay.attempt()).toBe(true);
    expect(sound.play).toHaveBeenCalledOnce();
  });

  it("listens for every activation event, touch release included", async () => {
    const on = target();
    await autoplayWithFallback({ media: media(), target: on, canPlay: () => true }).attempt();
    expect(on.addEventListener.mock.calls.map(([type]) => type)).toEqual([...ACTIVATION_EVENTS]);
    expect(ACTIVATION_EVENTS).toEqual(expect.arrayContaining(["pointerup", "touchend", "keydown", "click"]));
  });

  it("ignores interactions the caller excludes, such as the mute button", async () => {
    const sound = media();
    const on = target();
    const autoplay = autoplayWithFallback({
      media: sound,
      target: on,
      canPlay: () => true,
      ignore: (event) => event.type === "click",
    });
    await autoplay.attempt();
    sound.allow();
    on.fire("click");
    await settle();
    expect(sound.play).toHaveBeenCalledOnce();
  });

  it("does nothing while the visitor does not want sound (a saved mute)", async () => {
    const sound = media();
    sound.allow();
    const on = target();
    const autoplay = autoplayWithFallback({ media: sound, target: on, canPlay: () => false });
    expect(await autoplay.attempt()).toBe(false);
    on.fire("click");
    await settle();
    expect(sound.play).not.toHaveBeenCalled();
    expect(on.addEventListener).not.toHaveBeenCalled();
  });

  it("removes its listeners on dispose", async () => {
    const sound = media();
    const on = target();
    const autoplay = autoplayWithFallback({ media: sound, target: on, canPlay: () => true });
    await autoplay.attempt();
    autoplay.dispose();
    expect(on.count()).toBe(0);
    sound.allow();
    on.fire("keydown");
    await settle();
    expect(sound.play).toHaveBeenCalledOnce();
  });
});
