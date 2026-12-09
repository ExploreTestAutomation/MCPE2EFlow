const { test, expect } = require('@playwright/test');

test.describe('Empty cart', () => {
  test('Prevent checkout with an empty cart', async ({ page }) => {
    // 1. Sign in and open the cart without adding products.
    await page.goto('https://www.saucedemo.com');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();

    // 2. Attempt to proceed to checkout.
    await page.locator('[data-test="checkout"]').click();
    await expect(page).toHaveURL(/cart\.html$/);
  });
});
