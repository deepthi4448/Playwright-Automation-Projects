import {test, expect} from "@playwright/test"
test('verifying amazon page', async({page}) => {
    await page.goto('https://www.amazon.in/')
    console.log( await page.title())
    await expect(page).toHaveTitle(/Amazon/i)
    await page.waitForTimeout(5000)
})