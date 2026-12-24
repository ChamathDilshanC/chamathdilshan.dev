/**
 * @file christmas.test.ts
 * @description Unit tests for the Christmas season: the 1–31 December window,
 *              every asset self-hosted (the three animations present as
 *              dotLottie archives), the vendored snow script (snowflakes
 *              only) and dotLottie wasm (matching the player).
 * @author ChamathDilshanC
 * @created 2026-12-07
 * @lastModified 2026-12-24
 */

import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { CHRISTMAS_ASSETS, isChristmasSeason } from "@/lib/christmas";
import { publicContentSecurityPolicy } from "@/lib/security-headers";

describe("isChristmasSeason", () => {
  it("is on for all of December, from the first second to the last, every year", () => {
    for (const year of [2026, 2027, 2028, 2035]) {
      expect(isChristmasSeason(new Date(year, 11, 1, 0, 0, 0))).toBe(true);
      expect(isChristmasSeason(new Date(year, 11, 25, 12, 0, 0))).toBe(true);
      expect(isChristmasSeason(new Date(year, 11, 31, 23, 59, 59))).toBe(true);
    }
  });

  it("is off the rest of the year", () => {
    for (const year of [2026, 2027]) {
      expect(isChristmasSeason(new Date(year, 10, 30, 23, 59, 59))).toBe(false);
      expect(isChristmasSeason(new Date(year + 1, 0, 1, 0, 0, 0))).toBe(false);
      for (let month = 0; month < 11; month += 1) {
        expect(isChristmasSeason(new Date(year, month, 15))).toBe(false);
      }
    }
  });
});

/** The three dotLottie animations: Santa, the sleigh and the greeting toast's Christmas tree. */
const ANIMATIONS = [CHRISTMAS_ASSETS.santa, CHRISTMAS_ASSETS.sleigh, CHRISTMAS_ASSETS.greeting];

describe("seasonal assets", () => {
  it("serves every asset from this origin, so no third party can take one away", () => {
    for (const url of Object.values(CHRISTMAS_ASSETS)) {
      expect(url.startsWith("/seasonal/")).toBe(true);
    }
    // Nothing seasonal is fetched from another origin, so the public CSP allows none for it.
    expect(publicContentSecurityPolicy()).not.toContain("lottie.host");
  });

  it("ships every animation as a dotLottie archive in public/seasonal", () => {
    for (const url of ANIMATIONS) {
      const file = readFileSync(path.join(process.cwd(), "public", url));
      // A .lottie file is a zip archive: it starts with the "PK\x03\x04" signature.
      expect(file.subarray(0, 4).equals(Buffer.from([0x50, 0x4b, 0x03, 0x04])), url).toBe(true);
    }
  });

  it("vendors the snow script without its full-screen edge glow", () => {
    const script = readFileSync(path.join(process.cwd(), "public", CHRISTMAS_ASSETS.snow.split("?")[0]), "utf8");
    expect(script).toContain("__xmas_snowflake__");
    expect(script).not.toContain("body::after");
  });

  it("vendors the exact wasm build of the installed dotLottie player", () => {
    const require = createRequire(import.meta.url);
    // The package's entry point sits in dist/, next to the wasm.
    const dist = path.dirname(require.resolve("@lottiefiles/dotlottie-web"));
    const installed = readFileSync(path.join(dist, "dotlottie-player.wasm"));
    const vendored = readFileSync(path.join(process.cwd(), "public", CHRISTMAS_ASSETS.wasm));
    expect(vendored.equals(installed)).toBe(true);
  });
});
