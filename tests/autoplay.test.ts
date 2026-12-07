/**
 * @file autoplay.test.ts
 * @description Unit tests for autoplayWithFallback: sound starts at once when
 *              the browser allows it, otherwise on the first interaction that
 *              grants permission, and the listeners go once it has started.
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

/** A media element whose play() is refused until `allow()` is called. */
function media() {
  let allowed = false;
  const play = vi.fn(() => (allowed ? Promise.resolve() : Promise.reject(blocked())));
  return { play, allow: () => (allowed = true) };
}

async function settle(): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 0));
}

describe("autoplayWithFallback", () => {
  it("starts right away when the browser allows it and listens for nothing", async () => {
    const sound = media();
    sound.allow();
    const target = new EventTarget();
    const add = vi.spyOn(target, "addEventListener");
    const onStarted = vi.fn();

    const autoplay = autoplayWithFallback({ media: sound, target, canPlay: () => true, onStarted });
    expect(await autoplay.attempt()).toBe(true);
    expect(onStarted).toHaveBeenCalledOnce();
    expect(add).not.toHaveBeenCalled();
  });

  it("waits for an interaction when blocked, and keeps waiting until one is accepted", async () => {
    const sound = media();
    const target = new EventTarget();
    const onBlocked = vi.fn();
    const onStarted = vi.fn();

    const autoplay = autoplayWithFallback({ media: sound, target, canPlay: () => true, onBlocked, onStarted });
    expect(await autoplay.attempt()).toBe(false);
    expect(onBlocked).toHaveBeenCalledOnce();

    // The press of a tap does not grant permission yet: still waiting.
    target.dispatchEvent(new Event("pointerdown"));
    await settle();
    expect(onStarted).not.toHaveBeenCalled();

    // The finger lifts: now the browser allows sound.
    sound.allow();
    target.dispatchEvent(new Event("touchend"));
    await settle();
    expect(onStarted).toHaveBeenCalledOnce();

    // Listeners are gone once it started.
    const calls = sound.play.mock.calls.length;
    target.dispatchEvent(new Event("click"));
    await settle();
    expect(sound.play.mock.calls.length).toBe(calls);
  });

  it("listens for every activation event, touch release included", async () => {
    const target = new EventTarget();
    const add = vi.spyOn(target, "addEventListener");
    await autoplayWithFallback({ media: media(), target, canPlay: () => true }).attempt();
    expect(add.mock.calls.map(([type]) => type)).toEqual([...ACTIVATION_EVENTS]);
    expect(ACTIVATION_EVENTS).toEqual(expect.arrayContaining(["pointerup", "touchend", "keydown", "click"]));
  });

  it("ignores interactions the caller excludes, such as the mute button", async () => {
    const sound = media();
    const target = new EventTarget();
    const autoplay = autoplayWithFallback({
      media: sound,
      target,
      canPlay: () => true,
      ignore: (event) => event.type === "click",
    });
    await autoplay.attempt();
    sound.allow();
    target.dispatchEvent(new Event("click"));
    await settle();
    expect(sound.play).toHaveBeenCalledOnce();
  });

  it("does nothing while the visitor does not want sound", async () => {
    const sound = media();
    const target = new EventTarget();
    const add = vi.spyOn(target, "addEventListener");
    const autoplay = autoplayWithFallback({ media: sound, target, canPlay: () => false });
    expect(await autoplay.attempt()).toBe(false);
    expect(sound.play).not.toHaveBeenCalled();
    expect(add).not.toHaveBeenCalled();
  });

  it("removes its listeners on dispose", async () => {
    const sound = media();
    const target = new EventTarget();
    const autoplay = autoplayWithFallback({ media: sound, target, canPlay: () => true });
    await autoplay.attempt();
    autoplay.dispose();
    sound.allow();
    target.dispatchEvent(new Event("keydown"));
    await settle();
    expect(sound.play).toHaveBeenCalledOnce();
  });
});
