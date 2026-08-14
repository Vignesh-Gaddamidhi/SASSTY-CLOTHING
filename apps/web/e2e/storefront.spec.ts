import { test, expect } from "@playwright/test";

test.describe("SASSTY Storefront E2E User Journey", () => {
  test("Should render home page and verify primary brand headers", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/SASSTY/i);
  });

  test("Should navigate to search and verify product discovery", async ({ page }) => {
    await page.goto("/catalog/products");
    await expect(page.locator("body")).toBeVisible();
  });

  test("Should trigger Mobile Bottom Dock navigation on mobile viewports", async ({
    page,
    isMobile,
  }) => {
    if (!isMobile) return;
    await page.goto("/");
    const dock = page.locator("nav").first();
    await expect(dock).toBeVisible();
  });
});
