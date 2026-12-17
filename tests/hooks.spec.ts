import { test, expect } from '@playwright/test';

test.describe.serial('Login Page Test Suite', () => {

  // 1. Executes once before all tests
  test.beforeAll(async () => {
    console.log('Before All: Starting Login Test Suite');
  });

  // 2. Executes before every test
  test.beforeEach(async ({ page }) => {
    console.log('Before Each: Opening Login Page');
    await page.goto('https://www.saucedemo.com/');
  });

  // Test Case 1
  test('Verify page title', async ({ page }) => {
    console.log('Test 1: Verify Page Title');

    await expect(page).toHaveTitle('Swag Labs');
  });

  // Test Case 2
  test('Verify username field', async ({ page }) => {
    console.log('Test 2: Verify Username Field');

    await expect(page.locator('#user-name')).toBeVisible();
  });
  // Test Case 3
  test('Verify login with valid credentials', async ({ page }) => {
    console.log('Test 3: Verify Valid Login');

    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    await expect(page).toHaveURL(/inventory/);
  });

  // 3. Executes after every test
  test.afterEach(async () => {
    console.log('After Each: Test Completed');
  });

  // 4. Executes once after all tests
  test.afterAll(async () => {
    console.log('After All: Login Test Suite Completed');
  });

});