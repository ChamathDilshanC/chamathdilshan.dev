/**
 * @file christmas.ts
 * @description The Christmas season window (1–31 December, every year, in the
 *              visitor's local time) and the assets the seasonal decorations
 *              use: two Lottie animations on the LottieFiles CDN, the
 *              self-hosted dotLottie player, snow script and music.
 * @author ChamathDilshanC
 * @created 2026-12-07
 * @lastModified 2026-12-07
 */

/** `Date#getMonth()` value of December (months count from 0). */
const DECEMBER = 11;

/**
 * Whether the given moment falls in the Christmas season: any time from
 * 1 December 00:00 to 31 December 23:59:59, judged on the local calendar.
 *
 * @param date - The moment to test; defaults to now.
 * @returns `true` in December, `false` in every other month.
 * @example
 * isChristmasSeason(new Date(2026, 11, 31, 23, 59)); // true
 * isChristmasSeason(new Date(2027, 0, 1));           // false
 */
export function isChristmasSeason(date: Date = new Date()): boolean {
  return date.getMonth() === DECEMBER;
}

/**
 * Seasonal assets. The Lottie files stream from lottie.host, which
 * `publicContentSecurityPolicy` allows in `connect-src`; everything else is
 * served from this origin so no third-party code runs on the page.
 */
export const CHRISTMAS_ASSETS = {
  /** "Santa Claus" (dotLottie, 2160×2160). */
  santa: "https://lottie.host/b14cc14e-f060-4d52-b646-bdd79a4ad644/b3U2FXHH6L.lottie",
  /** "Santa sleigh" with reindeer (dotLottie, 960×480). */
  sleigh: "https://lottie.host/34e3a71e-e781-4d8a-8b7f-6275bbda8719/GrGGHRQVkO.lottie",
  /**
   * The dotLottie renderer. Copied from `@lottiefiles/dotlottie-web` (pinned in
   * package.json); tests/christmas.test.ts fails if the two drift apart.
   */
  wasm: "/seasonal/dotlottie-player.wasm",
  music: "/seasonal/christmas-music.mp3",
  /**
   * Snow script, vendored from christmas-scripts.arnaullopart.com, with its
   * red/green edge glow (a `body::after` inset shadow that tinted the whole
   * frame orange) removed: only the snowflakes remain. Its own date check is
   * deliberately wider than the season: `isChristmasSeason` decides whether
   * it loads, and that check reads the end date as UTC midnight, so
   * `endDate=12-31` would drop most of 31 December.
   */
  snow: "/seasonal/christmas-snowflakes.min.js?startDate=11-30&endDate=01-02",
} as const;

/** localStorage key holding the visitor's music choice (`"on"` / `"off"`). */
export const MUSIC_STORAGE_KEY = "christmas-music";

/** Playback volume: audible, but under the page rather than over it. */
export const MUSIC_VOLUME = 0.35;
