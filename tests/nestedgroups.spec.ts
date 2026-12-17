//nested describe



import { test, expect } from '@playwright/test';

test.describe('Login Page Test Suite', () => {

  // Nested describe block 1
  test.describe('Login Page UI Tests', () => {

    test('Verify page title', async ({ page }) => {
      await page.goto('https://www.saucedemo.com/');

      await expect(page).toHaveTitle('Swag Labs');
    });

    test('Verify username field is visible', async ({ page }) => {
      await page.goto('https://www.saucedemo.com/');

      await expect(page.locator('#user-name')).toBeVisible();
    });

    test('Verify password field is visible', async ({ page }) => {
      await page.goto('https://www.saucedemo.com/');

      await expect(page.locator('#password')).toBeVisible();
    });

  });// Nested describe block 2
  test.describe('Login Functionality Tests', () => {

    test('Verify login with valid credentials', async ({ page }) => {
      await page.goto('https://www.saucedemo.com/');

      await page.locator('#user-name').fill('standard_user');
      await page.locator('#password').fill('secret_sauce');
      await page.locator('#login-button').click();

      await expect(page).toHaveURL(/inventory/);
    });

  });

});