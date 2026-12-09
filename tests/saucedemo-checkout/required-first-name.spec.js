const { test, expect } = require('@playwright/test');
const { openCheckoutInfo, signInAndAddBackpack } = require('./helpers');

test.describe('Checkout information validation', () => {
  test('Require first name', async ({ page }) => {
    // 1. Navigate to checkout information with an item in the cart.
    await signInAndAddBackpack(page);
    await openCheckoutInfo(page);
    await expect(page.getByRole('textbox', { name: 'First Name' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Last Name' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Zip/Postal Code' })).toBeVisible();

    // 2. Leave First Name blank, fill the other fields, and select Continue.
    await page.locator('[data-test="lastName"]').fill('Customer');
    await page.locator('[data-test="postalCode"]').fill('12345');
    await page.locator('[data-test="continue"]').click();
    await expect(page).toHaveURL(/checkout-step-one\.html$/);
    await expect(page.getByText('Error: First Name is required')).toBeVisible();
  });
});
