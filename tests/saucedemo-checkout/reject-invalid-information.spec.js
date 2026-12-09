const { test, expect } = require('@playwright/test');
const { openCheckoutInfo, signInAndAddBackpack } = require('./helpers');

test.describe('Checkout information validation', () => {
  test('Reject special characters in checkout information', async ({ page }) => {
    // 1. Navigate to checkout information with an item in the cart.
    await signInAndAddBackpack(page);
    await openCheckoutInfo(page);

    // 2. Submit special characters and an invalid postal value.
    await page.locator('[data-test="firstName"]').fill('!@#');
    await page.locator('[data-test="lastName"]').fill('QA');
    await page.locator('[data-test="postalCode"]').fill('12-!?');
    await page.locator('[data-test="continue"]').click();
    await expect(page).toHaveURL(/checkout-step-one\.html$/);
    await expect(page.getByRole('alert')).toBeVisible();
  });
});
