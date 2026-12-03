/**
 * @file a11y-motion.spec.ts
 * @description Automated accessibility checks (axe, WCAG 2.2 AA rules) on
 * every public page, and the reduced-motion contract: with motion reduced,
 * all scroll-revealed text is fully visible and nothing autoplays.
 *
 * Axe catches roughly a third of accessibility issues; the manual checks are
 * listed in docs/frontend/TESTING_REPORT.md.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-03
 */
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { FIRST_ARTICLE, PUBLIC_ROUTES } from "./routes";

for (const route of [...PUBLIC_ROUTES, { path: "/missing-page", name: "404" }]) {
  test(`${route.name} has no serious accessibility violations`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(route.path, { waitUntil: "networkidle" });
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    const serious = results.violations.filter((violation) => violation.impact === "serious" || violation.impact === "critical");
    expect(
      serious.map((violation) => `${violation.id}: ${violation.nodes.map((node) => node.target.join(" ")).join(", ")}`),
    ).toEqual([]);
  });
}

test.describe("reduced motion", () => {
  test("shows every reveal fully and keeps the home page static", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.mouse.wheel(0, 4000);
    const hidden = await page.evaluate(() =>
      Array.from(document.querySelectorAll<HTMLElement>(".reveal-unit, .rise-unit, .inview-item, .enter")).filter(
        (element) => Number(getComputedStyle(element).opacity) < 0.99,
      ).length,
    );
    expect(hidden).toBe(0);
  });

  test("does not autoplay article cover video", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(`/thoughts/${FIRST_ARTICLE}`, { waitUntil: "networkidle" });
    const playing = await page.evaluate(() => Array.from(document.querySelectorAll("video")).some((video) => !video.paused));
    expect(playing).toBe(false);
  });
});
