/**
 * @file ChristmasMusic.tsx
 * @description Looping Christmas music for the season, with a floating
 *              button to mute or resume it. The choice is remembered.
 * @author ChamathDilshanC
 * @created 2026-12-07
 * @lastModified 2026-12-07
 */

"use client";

import { Music, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CHRISTMAS_ASSETS, MUSIC_STORAGE_KEY, MUSIC_VOLUME } from "@/lib/christmas";

/** Pointer, touch and keyboard events that count as a user gesture for autoplay. */
const GESTURES = ["pointerdown", "touchend", "keydown"] as const;

/**
 * Reads the visitor's saved choice.
 *
 * @returns `false` only when they muted the music before; storage errors
 * (private mode, blocked storage) count as no choice.
 */
function wantsMusic(): boolean {
  try {
    return localStorage.getItem(MUSIC_STORAGE_KEY) !== "off";
  } catch {
    return true;
  }
}

/**
 * Saves the visitor's choice; silently skipped where storage is unavailable.
 *
 * @param on - Whether the music should play on later visits.
 */
function rememberChoice(on: boolean): void {
  try {
    localStorage.setItem(MUSIC_STORAGE_KEY, on ? "on" : "off");
  } catch {
    // The choice then lasts for this page view only.
  }
}

/**
 * Music player and its mute button. Client-only (inside ChristmasDecor).
 * Takes no props.
 *
 * The music tries to start on its own as soon as the decorations load,
 * unless the visitor muted it on an earlier visit. Browsers decide whether
 * a page may play sound before the visitor interacts with it (Chrome allows
 * it on sites a visitor often plays media on, Safari and Firefox per their
 * autoplay setting), and no page can override that. When the browser
 * refuses, the music starts on the visitor's first click, tap or key press
 * instead. It pauses while the tab is hidden and resumes when the visitor
 * comes back.
 *
 * State: whether the audio is playing (drives the icon and label) and the
 * visitor's wish (a ref, read by the gesture and visibility listeners).
 *
 * @returns The floating music button.
 */
export function ChristmasMusic(): React.JSX.Element {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const wantedRef = useRef(true);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    wantedRef.current = wantsMusic();

    const audio = new Audio();
    // Fetched by the first play() call (right away, or on the first gesture).
    audio.preload = "none";
    audio.loop = true;
    audio.volume = MUSIC_VOLUME;
    audio.src = CHRISTMAS_ASSETS.music;
    audioRef.current = audio;

    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    const play = () => {
      // play() rejects when the browser still blocks sound; the next gesture retries.
      if (wantedRef.current && !document.hidden) audio.play().catch(() => {});
    };
    const onGesture = () => {
      play();
      GESTURES.forEach((type) => window.removeEventListener(type, onGesture));
    };
    GESTURES.forEach((type) => window.addEventListener(type, onGesture, { passive: true }));
    // Try right away; play() rejects when the browser blocks autoplay, and
    // the gesture listeners above then start it.
    play();

    // Never keep playing from a background tab; resume only if it was playing.
    const onVisibility = () => {
      if (document.hidden) audio.pause();
      else if (audio.currentTime > 0) play();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      GESTURES.forEach((type) => window.removeEventListener(type, onGesture));
      document.removeEventListener("visibilitychange", onVisibility);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
      audioRef.current = null;
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    wantedRef.current = audio.paused;
    rememberChoice(wantedRef.current);
    if (wantedRef.current) audio.play().catch(() => {});
    else audio.pause();
  };

  const label = playing ? "Mute Christmas music" : "Play Christmas music";
  const Icon = playing ? Music : VolumeX;

  return (
    <button
      type="button"
      className="christmas-music"
      data-playing={playing || undefined}
      aria-label={label}
      aria-pressed={playing}
      title={label}
      // The click itself is also a gesture: stop it from reaching the
      // one-time autoplay listener, which would undo a mute.
      onPointerDown={(event) => event.stopPropagation()}
      onKeyDown={(event) => event.stopPropagation()}
      onTouchEnd={(event) => event.stopPropagation()}
      onClick={toggle}
    >
      <Icon aria-hidden size={18} strokeWidth={1.8} />
    </button>
  );
}
