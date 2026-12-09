const { test, expect } = require('@playwright/test');
const { enterValidCheckoutInfo, openCheckoutInfo, signInAndAddBackpack } = require('./helpers');

test.describe('Order completion', () => {
  test('Complete order and return home', async ({ page }) => {
    // 1. Add the backpack and inspect the valid order overview.
    await signInAndAddBackpack(page);
    await openCheckoutInfo(page);
    await enterValidCheckoutInfo(page);
    await expect(page.getByText('Total: $32.39')).toBeVisible();

    // 2. Finish the order.
    await page.locator('[data-test="finish"]').click();
    await expect(page).toHaveURL(/checkout-complete\.html$/);
    await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Back Home' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();

    // 3. Return to Products.
    await page.locator('[data-test="back-to-products"]').click();
    await expect(page).toHaveURL(/inventory\.html$/);
    await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();
  });
});
