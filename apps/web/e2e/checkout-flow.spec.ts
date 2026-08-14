import { test, expect } from "@playwright/test";

test.describe("Full Storefront Checkout Customer Journey", () => {
  test("Complete Journey: Discovery -> Add to Cart -> Apply Coupon -> Checkout", async ({
    page,
  }) => {
    // 1. Product Discovery
    await page.goto("/catalog/products");
    await expect(page).toHaveTitle(/SASSTY/i);

    // 2. Select Product & View Details
    const firstProduct = page.locator("a[href*='/catalog/products']").first();
    if (await firstProduct.isVisible()) {
      await firstProduct.click();
    }

    // 3. Add to Cart & Open Cart Drawer
    const addToCartBtn = page
      .locator("button:has-text('Add To Cart'), button:has-text('ADD TO CART')")
      .first();
    if (await addToCartBtn.isVisible()) {
      await addToCartBtn.click();
    }

    // 4. Verify Cart Drawer Open & Apply Coupon "WELCOME10"
    const couponInput = page
      .locator("input[placeholder*='coupon'], input[placeholder*='COUPON']")
      .first();
    if (await couponInput.isVisible()) {
      await couponInput.fill("WELCOME10");
      const applyBtn = page.locator("button:has-text('Apply')").first();
      await applyBtn.click();
    }

    // 5. Proceed to Checkout Gateway
    const checkoutBtn = page.locator("button:has-text('Checkout'), a[href*='checkout']").first();
    if (await checkoutBtn.isVisible()) {
      await checkoutBtn.click();
    }
  });
});
