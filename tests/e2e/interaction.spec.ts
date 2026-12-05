/**
 * @file interaction.spec.ts
 * @description Navigation, the mobile menu (focus, Escape, inert page) and
 * the contact form's validation and honest delivery states.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
import { expect, test } from "@playwright/test";

// Tagged, so each runs only in its project (playwright.config.ts) instead of
// being reported as skipped in the other one.
test.describe("desktop navigation", { tag: "@desktop" }, () => {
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

test.describe("mobile menu", { tag: "@mobile" }, () => {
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
  const fill = async (page: import("@playwright/test").Page) => {
    await page.getByLabel("First name").fill("Test");
    await page.getByLabel("Last name").fill("Visitor");
    await page.getByLabel("Your email").fill("visitor@example.com");
    await page.getByLabel("Topic").selectOption({ index: 1 });
    await page.getByLabel("Message").fill("I would like to talk about a project.");
  };

  test("reports every invalid field and focuses the first", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: /send message/i }).click();
    await expect(page.getByLabel("First name")).toBeFocused();
    await expect(page.getByLabel("First name")).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("main").getByRole("alert")).toHaveText(/fix 5 fields/i);
  });

  test("never claims a message was sent when it could not be delivered", async ({ page }) => {
    // Whatever backend this build points at, the message endpoint fails here.
    await page.route("**/api/contact", (route) => route.abort());
    await page.goto("/contact");
    await fill(page);
    await page.getByRole("button", { name: /send message/i }).click();
    await expect(page.locator("main").getByRole("alert")).toHaveText(/could not be reached|not connected/i);
    await expect(page.locator("main").getByRole("status")).not.toHaveText(/has been sent/i);
    await expect(page.getByLabel("Message")).toHaveValue("I would like to talk about a project.");
    await expect(page).toHaveURL(/\/contact$/);
  });
});
