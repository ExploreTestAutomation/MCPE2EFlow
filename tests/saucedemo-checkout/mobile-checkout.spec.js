const { test, expect } = require('@playwright/test');
const { enterValidCheckoutInfo, openCheckoutInfo, signInAndAddBackpack } = require('./helpers');

test.describe('Mobile checkout', () => {
  test('Use checkout at a mobile viewport', async ({ page }) => {
    // 1. Set a mobile viewport and complete checkout information.
    await page.setViewportSize({ width: 375, height: 812 });
    await signInAndAddBackpack(page);
    await openCheckoutInfo(page);
    await expect(page.getByRole('textbox', { name: 'First Name' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Continue' })).toBeVisible();
    await enterValidCheckoutInfo(page);

    // 2. Verify the mobile overview controls and totals remain available.
    await expect(page.getByText('Total: $32.39')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cancel' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Finish' })).toBeVisible();
  });
});
