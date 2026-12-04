/**
 * @file playwright.config.ts
 * @description End-to-end, accessibility and visual test configuration.
 *
 * Tests run against a production build (`npm run build` first), because the
 * strict CSP, nonces and per-request rendering only behave like production
 * there. Set PLAYWRIGHT_BASE_URL to test an already running server instead.
 *
 * Tests tagged @desktop or @mobile run only in that project. Visual snapshots
 * (visual.spec.ts) run only with VISUAL=1, because their baselines are kept
 * per machine.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
import { defineConfig, devices } from "@playwright/test";

const port = Number(process.env.PLAYWRIGHT_PORT ?? 3100);
const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? `http://localhost:${port}`;

export default defineConfig({
  testDir: "tests/e2e",
  testIgnore: process.env.VISUAL ? [] : ["**/visual.spec.ts"],
  timeout: 60_000,
  expect: { timeout: 10_000, toHaveScreenshot: { maxDiffPixelRatio: 0.02, animations: "disabled" } },
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"]],
  // Visual baselines depend on the OS font renderer, so they live per machine.
  snapshotPathTemplate: "{testDir}/__screenshots__/{platform}/{projectName}/{arg}{ext}",
  use: {
    baseURL,
    trace: "retain-on-failure",
    // Visible browser channel when available locally; CI uses bundled Chromium.
    ...(process.env.CI ? {} : { channel: "chrome" }),
  },
  projects: [
    { name: "desktop", grepInvert: /@mobile/, use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "mobile", grepInvert: /@desktop/, use: { ...devices["Pixel 7"], viewport: { width: 390, height: 844 } } },
  ],
  webServer: process.env.PLAYWRIGHT_BASE_URL
    ? undefined
    : {
        // The specs use the bundled fixtures. A fetch cache left by a run against
        // an API would serve that API's content instead (detail pages then 404),
        // so the test server starts without it.
        command: `node -e "require('fs').rmSync('.next/cache/fetch-cache',{recursive:true,force:true})" && npx next start -p ${port}`,
        url: baseURL,
        reuseExistingServer: true,
        timeout: 120_000,
      },
});
