/**
 * @file ChristmasMusic.tsx
 * @description Looping Christmas music for the season, started as early as
 *              the browser allows, with a floating button to mute or resume
 *              it. The choice is remembered.
 * @author ChamathDilshanC
 * @created 2026-12-07
 * @lastModified 2026-12-08
 */

"use client";

import { Music, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { autoplayWithFallback } from "@/lib/autoplay";
import { CHRISTMAS_ASSETS, MUSIC_STORAGE_KEY, MUSIC_VOLUME } from "@/lib/christmas";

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
 * Whether the visitor asked to save data (Data Saver, Lite mode) or is on a
 * very slow connection. `navigator.connection` is Chromium-only.
 *
 * @returns `true` when the music should not be downloaded ahead of a tap.
 */
function savesData(): boolean {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } })
    .connection;
  return Boolean(connection?.saveData) || /(^|-)2g$/.test(connection?.effectiveType ?? "");
}

/**
 * Music player and its mute button. Client-only (inside ChristmasDecor).
 * Takes no props.
 *
 * The music starts on its own as soon as the decorations load, unless the
 * visitor muted it on an earlier visit. Browsers decide whether a page may
 * play sound before the visitor interacts with it: Chrome allows it on sites
 * a visitor often plays media on, Safari and Firefox per their autoplay
 * setting, and no page can override that. When the browser refuses, the
 * music is downloaded in the background and starts on the visitor's first
 * click, tap or key press anywhere on the page (see `autoplayWithFallback`),
 * while the button pulses to show that music is waiting. It pauses while the
 * tab is hidden and resumes when the visitor comes back.
 *
 * One `Audio` element per mount (the component lives in the persistent site
 * chrome, so client-side navigation keeps it), released on unmount. A saved
 * "off" is never overridden: nothing plays until the visitor unmutes.
 *
 * State: whether the audio is playing (icon and label) and whether it is
 * waiting for an interaction (pulse); the visitor's wish is a ref, read by
 * the listeners.
 *
 * @returns The floating music button.
 */
export function ChristmasMusic(): React.JSX.Element {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const autoplayRef = useRef<ReturnType<typeof autoplayWithFallback> | null>(null);
  const wantedRef = useRef(true);
  const [playing, setPlaying] = useState(false);
  const [waiting, setWaiting] = useState(false);

  useEffect(() => {
    wantedRef.current = wantsMusic();

    const audio = new Audio();
    // Fetched by the first play() call, or ahead of the first tap once the
    // browser has blocked autoplay (below).
    audio.preload = "none";
    audio.loop = true;
    audio.volume = MUSIC_VOLUME;
    audio.src = CHRISTMAS_ASSETS.music;
    audioRef.current = audio;

    const onPlay = () => {
      setPlaying(true);
      setWaiting(false);
    };
    const onPause = () => setPlaying(false);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    const autoplay = autoplayWithFallback({
      media: audio,
      target: window,
      canPlay: () => wantedRef.current && !document.hidden,
      // The mute button decides for itself; a tap on it must not start the
      // music it is about to mute.
      ignore: (event) => event.target instanceof Node && Boolean(buttonRef.current?.contains(event.target)),
      onBlocked: () => {
        setWaiting(true);
        // Download now, so the first tap starts the sound at once.
        if (!savesData()) audio.preload = "auto";
      },
    });
    autoplayRef.current = autoplay;
    // First try as soon as the player exists (the page has loaded).
    void autoplay.attempt();

    // Never keep playing from a background tab. Coming back starts (or
    // resumes) it: a page opened in a background tab skipped the first try
    // above, so this is its first chance to play or to wait for a tap.
    // attempt() does nothing while the visitor has muted the music.
    const onVisibility = () => {
      if (document.hidden) audio.pause();
      else void autoplay.attempt();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      autoplay.dispose();
      autoplayRef.current = null;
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
    setWaiting(false);
    // The click is a genuine interaction, so this play is allowed; the same
    // path as autoplay, so a second play() is never started.
    if (wantedRef.current) void autoplayRef.current?.attempt();
    else audio.pause();
  };

  const label = playing ? "Mute Christmas music" : waiting ? "Tap anywhere to play Christmas music" : "Play Christmas music";
  const Icon = playing ? Music : VolumeX;

  return (
    <button
      ref={buttonRef}
      type="button"
      className="christmas-music"
      data-playing={playing || undefined}
      data-waiting={waiting || undefined}
      aria-label={label}
      aria-pressed={playing}
      title={label}
      onClick={toggle}
    >
      <Icon aria-hidden size={18} strokeWidth={1.8} />
    </button>
  );
}
