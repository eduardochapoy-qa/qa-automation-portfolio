const { test, expect } = require('@playwright/test');

test('TC-AUTO-03: Complete End-to-End purchase flow for Sauce Labs Backpack', async ({ page }) => {
  // 1. Login
  await page.goto('https://saucedemo.com');
  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();

  // 2. Add Backpack to Cart & verify badge shows "1"
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    // 3. Go to Cart & verify item is listed
  await page.locator('.shopping_cart_link').click();
  await expect(page).toHaveURL(/cart\.html/);
  await expect(page.locator('.cart_item .inventory_item_name')).toHaveText('Sauce Labs Backpack');

  // 4. Proceed to Checkout & fill shipping details
  await page.locator('#checkout').click();
  await page.locator('#first-name').fill('Eduardo');
  await page.locator('#last-name').fill('Chapoy');
  await page.locator('#postal-code').fill('44100');
  await page.locator('#continue').click();

  // 5. Finish purchase & assert confirmation message
  await page.locator('#finish').click();
  await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
});
