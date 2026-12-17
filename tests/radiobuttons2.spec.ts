
//assignment


import {test, expect, Locator} from "@playwright/test"

test("Verifing radio buttons", async({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com")

    const radio = page.locator("input[type='radio']")

    await expect(radio).toHaveCount(2)

    for(let i=0; i<2; i++){
        await expect(radio.nth(i)).toBeVisible()
    }
    


   const opt1 = page.locator("label[for= 'female']")
    await opt1.click()

    //await expect(opt1).toBeChecked()

    //const opt2 = page.locator("label[for='male']")
    //await expect(opt2).not.toBeChecked()
    
    
    await expect(radio.nth(0)).not.toBeChecked()
    await expect(radio.nth(1)).toBeChecked()
    
    await page.waitForTimeout(5000)

})