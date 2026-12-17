import{test, expect, chromium} from "@playwright/test"

test("Scrolling", async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.locator("#comboBox").click()
    //xpath format to select item from a scroll input
    //const item =  page.locator(" //div[@id='dropdown']/child::div[text()='Item 33']")
    //await item.click()


    //css 
    await page.locator("#dropdown div:nth-child(56)").click()
    await page.waitForTimeout(5000)
})