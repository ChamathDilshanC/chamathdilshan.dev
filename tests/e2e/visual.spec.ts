/**
 * @file visual.spec.ts
 * @description First-viewport visual regression snapshots of every public
 * page on desktop and mobile, with motion reduced and video masked so the
 * frames are deterministic.
 *
 * Baselines depend on the operating system's font rendering, so they are
 * kept per machine (tests/e2e/__screenshots__ is git-ignored). Create them
 * with `VISUAL=1 npm run test:e2e -- visual.spec.ts --update-snapshots`, then
 * compare with `VISUAL=1 npm run test:e2e -- visual.spec.ts`. Without VISUAL
 * the config leaves this file out, so a run without baselines neither fails
 * nor reports skipped tests.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
import { expect, test } from "@playwright/test";
import { PUBLIC_ROUTES } from "./routes";

for (const route of [...PUBLIC_ROUTES, { path: "/missing-page", name: "404" }]) {
  test(`${route.name} first viewport`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(route.path, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await expect(page).toHaveScreenshot(`${route.name}.png`, { mask: [page.locator("video")] });
  });
}
