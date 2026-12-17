import{test, expect, Locator} from "@playwright/test"
test("verifying radio buttons", async ({page}) => {
    await page.goto("https://demo.guru99.com/test/radio.html")

    const radio = page.locator("input[type='radio']")
    await expect(radio).toHaveCount(3)
    for(let i=0; i<3; i++){
        await expect(radio.nth(i)).toBeVisible()
    }
    
//first type to assign a locator using var & .click method performs the click action
    const opt1 = page.locator("vfb-7-1")
//check the radio button
    await opt1.check()
    await expect(opt1).toBeChecked()
    await expect (page.locator("vfb-7-2")).not.toBeChecked()

    await expect((radio.nth(1))).not.toBeChecked()
    await page.waitForTimeout(5000)

})