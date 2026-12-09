const { test, expect } = require('@playwright/test');

test.describe('Checkout access', () => {
  test('Require an authenticated session for checkout', async ({ page }) => {
    // 1. Navigate directly to checkout while signed out.
    await page.goto('https://www.saucedemo.com/checkout-step-one.html');
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.getByRole('form', { name: 'Login' })).toBeVisible();
  });
});
