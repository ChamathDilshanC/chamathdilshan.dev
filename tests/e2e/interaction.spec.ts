/**
 * @file interaction.spec.ts
 * @description Navigation, the mobile menu (focus, Escape, inert page) and
 * the contact form's validation and honest mailto hand-off.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-03
 */
import { expect, test } from "@playwright/test";

test.describe("desktop navigation", () => {
  test.skip(({ viewport }) => (viewport?.width ?? 0) < 810, "desktop only");

  test("primary links navigate and mark the current section", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Primary" });
    await nav.getByRole("link", { name: "Work" }).click();
    await expect(page).toHaveURL(/\/work$/);
    await expect(nav.getByRole("link", { name: "Work" })).toHaveAttribute("aria-current", "page");
  });

  test("the skip link moves focus to the main content", async ({ page }) => {
    await page.goto("/about");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: /skip to content/i });
    await expect(skip).toBeFocused();
    await skip.press("Enter");
    await expect(page.locator("#main-content")).toBeFocused();
  });
});

test.describe("mobile menu", () => {
  test.skip(({ viewport }) => (viewport?.width ?? 0) >= 810, "mobile only");

  test("opens, traps focus, closes on Escape and returns focus", async ({ page }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Open menu" });
    await toggle.click();
    const menu = page.getByRole("navigation", { name: "Menu" });
    await expect(menu).toBeVisible();
    await expect(page.locator("#main-content")).toHaveAttribute("inert", "");

    // Tabbing many times never leaves the menu dialog area.
    for (let i = 0; i < 20; i += 1) await page.keyboard.press("Tab");
    const insideMenu = await page.evaluate(() => {
      const active = document.activeElement;
      return Boolean(active?.closest("header, [data-open]"));
    });
    expect(insideMenu).toBe(true);

    await page.keyboard.press("Escape");
    await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
    await expect(page.locator("#main-content")).not.toHaveAttribute("inert", "");
  });

  test("closes after choosing a page", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.getByRole("navigation", { name: "Menu" }).getByRole("link", { name: "About" }).click();
    await expect(page).toHaveURL(/\/about$/);
    await expect(page.getByRole("button", { name: "Open menu" })).toBeVisible();
  });
});

test.describe("contact form", () => {
  test("reports every invalid field and focuses the first", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: /write email/i }).click();
    await expect(page.getByLabel("Your name")).toBeFocused();
    await expect(page.getByLabel("Your name")).toHaveAttribute("aria-invalid", "true");
    await expect(page.getByRole("status")).toHaveText(/fix 3 fields/i);
  });

  test("hands a valid message to the email app without claiming it was sent", async ({ page }) => {
    await page.goto("/contact");
    await page.getByLabel("Your name").fill("Test Visitor");
    await page.getByLabel("Your email").fill("visitor@example.com");
    await page.getByLabel("Message").fill("I would like to talk about a project.");
    await page.getByRole("button", { name: /write email/i }).click();
    await expect(page.getByRole("status")).toHaveText(/email app should now be open/i);
    await expect(page.getByRole("status")).not.toHaveText(/sent successfully|thank you/i);
    await expect(page).toHaveURL(/\/contact$/);
  });
});
