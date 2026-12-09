const { test, expect } = require('@playwright/test');
const { enterValidCheckoutInfo, openCheckoutInfo, signInAndAddBackpack } = require('./helpers');

test.describe('Checkout cancellation', () => {
  test('Cancel checkout at information and overview', async ({ page }) => {
    // 1. Cancel from Checkout: Your Information.
    await signInAndAddBackpack(page);
    await openCheckoutInfo(page);
    await page.locator('[data-test="cancel"]').click();
    await expect(page).toHaveURL(/cart\.html$/);

    // 2. Continue through checkout and cancel from Checkout: Overview.
    await openCheckoutInfo(page);
    await enterValidCheckoutInfo(page);
    await page.locator('[data-test="cancel"]').click();
    await expect(page).toHaveURL(/cart\.html$/);
  });
});
