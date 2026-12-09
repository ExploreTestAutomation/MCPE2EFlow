const { test, expect } = require('@playwright/test');
const { openCheckoutInfo, signInAndAddBackpack } = require('./helpers');

test.describe('Checkout information validation', () => {
  test('Require last name', async ({ page }) => {
    // 1. Navigate to checkout information with an item in the cart.
    await signInAndAddBackpack(page);
    await openCheckoutInfo(page);

    // 2. Fill First Name and Zip/Postal Code, leave Last Name blank, and select Continue.
    await page.locator('[data-test="firstName"]').fill('QA');
    await page.locator('[data-test="postalCode"]').fill('12345');
    await page.locator('[data-test="continue"]').click();
    await expect(page).toHaveURL(/checkout-step-one\.html$/);
    await expect(page.getByText('Error: Last Name is required')).toBeVisible();
  });
});
