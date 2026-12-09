const { test, expect } = require('@playwright/test');
const { enterValidCheckoutInfo, openCheckoutInfo, signInAndAddBackpack } = require('./helpers');

test.describe('Order overview', () => {
  test('Review order overview totals and details', async ({ page }) => {
    // 1. Submit valid customer information for the backpack order.
    await signInAndAddBackpack(page);
    await openCheckoutInfo(page);
    await enterValidCheckoutInfo(page);

    // 2. Verify order summary, payment and shipping information, and totals.
    await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toBeVisible();
    await expect(page.getByText('Payment Information:')).toBeVisible();
    await expect(page.getByText('SauceCard #31337')).toBeVisible();
    await expect(page.getByText('Shipping Information:')).toBeVisible();
    await expect(page.getByText('Free Pony Express Delivery!')).toBeVisible();
    await expect(page.getByText('Item total: $29.99')).toBeVisible();
    await expect(page.getByText('Tax: $2.40')).toBeVisible();
    await expect(page.getByText('Total: $32.39')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cancel' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Finish' })).toBeVisible();
  });
});
