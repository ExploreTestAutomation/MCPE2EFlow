const { test, expect } = require('@playwright/test');
const { openCheckoutInfo, signInAndAddBackpack } = require('./helpers');

test.describe('Checkout information validation', () => {
  test('Require postal code', async ({ page }) => {
    // 1. Navigate to checkout information with an item in the cart.
    await signInAndAddBackpack(page);
    await openCheckoutInfo(page);

    // 2. Fill First Name and Last Name, leave Zip/Postal Code blank, and select Continue.
    await page.locator('[data-test="firstName"]').fill('QA');
    await page.locator('[data-test="lastName"]').fill('Customer');
    await page.locator('[data-test="postalCode"]').fill('');
    await page.locator('[data-test="continue"]').click();
    await expect(page).toHaveURL(/checkout-step-one\.html$/);
    await expect(page.getByText('Error: Postal Code is required')).toBeVisible();
  });
});
