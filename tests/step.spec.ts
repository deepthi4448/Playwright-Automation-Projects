import { test, expect } from '@playwright/test';

test('Verify login functionality', async ({ page }) => {

  await test.step('Step 1: Open login page', async () => {
    await page.goto('https://www.saucedemo.com/');
  });

  await test.step('Step 2: Enter username', async () => {
    await page.locator('#user-name').fill('standard_user');
  });

  await test.step('Step 3: Enter password', async () => {
    await page.locator('#password').fill('secret_sauce');
  });

  await test.step('Step 4: Click login button', async () => {
    await page.locator('#login-button').click();
  });

  await test.step('Step 5: Verify successful login', async () => {
    await expect(page).toHaveURL(/inventory/);
  });

});