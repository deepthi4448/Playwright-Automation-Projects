import { test, expect } from '@playwright/test';

test.describe('Login Page Test Suite', () => {// test.describe() is to organize multiple tests as groups 

  test(' @sanity Verify login page title',async  ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await expect(page).toHaveTitle('Swag Labs');
  });

  test('@smoke Verify login page URL', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });

  test('@smoke @sanity Verify username field is visible', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await expect(page.locator('#user-name')).toBeVisible();
  });

  test('@sanity Verify password field is visible', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await expect(page.locator('#password')).toBeVisible();
  });

});