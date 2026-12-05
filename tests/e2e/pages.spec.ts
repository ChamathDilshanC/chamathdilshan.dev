/**
 * @file pages.spec.ts
 * @description Every public page renders with one h1, a title, a canonical
 * link and no console errors (which is how CSP violations and hydration
 * failures surface). Old URLs redirect permanently; unknown URLs get the 404.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-03
 */
import { expect, test } from "@playwright/test";
import { FIRST_ARTICLE, FIRST_PROJECT, PUBLIC_ROUTES } from "./routes";

for (const route of PUBLIC_ROUTES) {
  test(`${route.name} renders cleanly`, async ({ page }) => {
    const problems: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") problems.push(message.text());
    });
    page.on("pageerror", (error) => problems.push(error.message));

    const response = await page.goto(route.path, { waitUntil: "networkidle" });
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page).toHaveTitle(/Chamath Dilshan/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /chamathdilshan\.com/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    expect(problems, problems.join("\n")).toEqual([]);
  });
}

test("old URLs redirect permanently to their new homes", async ({ request }) => {
  const cases = [
    ["/projects", "/work"],
    [`/projects/${FIRST_PROJECT}`, `/work/${FIRST_PROJECT}`],
    ["/blog", "/thoughts"],
    [`/blog/${FIRST_ARTICLE}`, `/thoughts/${FIRST_ARTICLE}`],
  ] as const;
  for (const [from, to] of cases) {
    const response = await request.get(from, { maxRedirects: 0 });
    expect(response.status(), from).toBe(308);
    expect(response.headers().location).toBe(to);
  }
});

test("unknown pages return the 404 page, which is not indexed", async ({ page }) => {
  const response = await page.goto("/this-route-was-never-deployed");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(/404/);
  await expect(page.locator('meta[name="robots"]')).toHaveCount(1);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  await page.getByRole("link", { name: /take me home/i }).click();
  await expect(page).toHaveURL(/\/$/);
});

test("unknown project and article slugs 404", async ({ request }) => {
  expect((await request.get("/work/not-a-project")).status()).toBe(404);
  expect((await request.get("/thoughts/not-an-article")).status()).toBe(404);
});

test("security headers and the nonce-based CSP are present", async ({ request }) => {
  const response = await request.get("/");
  const csp = response.headers()["content-security-policy"] ?? "";
  expect(csp).toMatch(/script-src[^;]*'nonce-/);
  expect(csp).not.toMatch(/script-src[^;]*'unsafe-eval'/);
  expect(response.headers()["x-content-type-options"]).toBe("nosniff");
});
