//test.skip annotation
import { test, expect } from '@playwright/test';

test.describe('Login Page Test Suite', () => {

  test('Verify page title', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await expect(page).toHaveTitle('Swag Labs');
  });

  //test.skip('Verify username field', async ({ page }) => { //it skips the test 
  test('Verify username field', async ({ page }) => { //.fixme also skips the test used when there is a bug
  await page.goto('https://www.saucedemo.com/');

    await expect(page.locator('#user-name')).toBeVisible();
  });

  test.fail('Verify password field', async ({ page }) => {
    await page.goto('https://www.saucedemo/');

    await expect(page.locator('#password')).toBeVisible();
  });

});