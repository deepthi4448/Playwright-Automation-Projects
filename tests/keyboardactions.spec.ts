import {test, expect} from "@playwright/test"

test("Verifying keyboard keys", async ({page}) => {
    await page.goto("https://text-compare.com")
    await expect(page).toHaveURL("https://text-compare.com")

    const text1= page.locator("#inputText1")
    await text1.click()

    await page.keyboard.insertText("Hello world")

    await page.keyboard.press("Control+A")

    await page.keyboard.press("Control+C")

    await page.keyboard.press("Tab")

    await page.keyboard.press("Control+V")

    await page.locator(".compareButtonText").click()

    await page.waitForTimeout(5000)


})