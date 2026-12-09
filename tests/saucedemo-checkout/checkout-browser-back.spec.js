const { test, expect } = require('@playwright/test');
const { enterValidCheckoutInfo, openCheckoutInfo, signInAndAddBackpack } = require('./helpers');

test.describe('Checkout navigation', () => {
  test('Return to checkout information with browser Back', async ({ page }) => {
    // 1. Reach Checkout: Overview using a product and valid customer information.
    await signInAndAddBackpack(page);
    await openCheckoutInfo(page);
    await enterValidCheckoutInfo(page);

    // 2. Use the browser Back action.
    await page.goBack();
    await expect(page).toHaveURL(/checkout-step-one\.html$/);
    await expect(page.getByRole('textbox', { name: 'First Name' })).toBeVisible();
  });
});
