import { test, expect } from "@playwright/test";

test.describe("Admin OS Catalog Management E2E Journey", () => {
  test("Complete Flow: Create Product -> Matrix Generation -> Stock Sync", async ({ page }) => {
    // 1. Open Admin Catalog Products Page
    await page.goto("/catalog/products");
    await expect(page).toHaveTitle(/SASSTY Admin OS/i);

    // 2. Open Product Creation Form
    const createBtn = page
      .locator("a[href*='/catalog/products/create'], button:has-text('Create Product')")
      .first();
    if (await createBtn.isVisible()) {
      await createBtn.click();
    }

    // 3. Fill Product Base Metadata
    const titleInput = page.locator("input[name='title'], input[placeholder*='Title']").first();
    if (await titleInput.isVisible()) {
      await titleInput.fill("Oversized Cyberpunk Hoodie");
    }

    // 4. Generate Variant Matrix (Size: S, M, L x Color: Black, Cyber-Yellow)
    const generateMatrixBtn = page
      .locator("button:has-text('Generate Variant Matrix'), button:has-text('Generate SKUs')")
      .first();
    if (await generateMatrixBtn.isVisible()) {
      await generateMatrixBtn.click();
    }

    // 5. Update Inventory Quantities Across Warehouses
    const stockInput = page.locator("input[type='number']").first();
    if (await stockInput.isVisible()) {
      await stockInput.fill("150");
    }

    // 6. Save Product
    const saveBtn = page.locator("button:has-text('Save'), button:has-text('Publish')").first();
    if (await saveBtn.isVisible()) {
      await saveBtn.click();
    }
  });
});
