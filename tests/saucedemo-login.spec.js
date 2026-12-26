const { test, expect } = require('@playwright/test');

test.describe('SauceDemo Authentication Suite', () => {

  test('TC-AUTO-01: Successful login with valid credentials', async ({ page }) => {
    await page.goto('https://saucedemo.com');

    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.locator('.title')).toHaveText('Products');
  });

  test('TC-AUTO-02: Locked out user receives error message', async ({ page }) => {
    await page.goto('https://saucedemo.com');

    await page.locator('#user-name').fill('locked_out_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    const errorBox = page.locator('[data-test="error"]');
    await expect(errorBox).toBeVisible();
    await expect(errorBox).toContainText('Sorry, this user has been locked out');
  });

});

