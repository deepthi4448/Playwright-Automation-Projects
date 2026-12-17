import {test, expect, Locator} from "@playwright/test"
test("verify locators", async ({page}) => {
    await page.goto("https://demowebshop.tricentis.com/")
    
    //page.getByAltText() locator
        const logo:Locator = page.getByAltText("Tricentis Demo Web Shop")
        await expect(logo).toBeVisible()

    //page.getByText() 
        const text1:Locator = page.getByText("Welcome to our store")
        await expect(text1).toBeVisible()

    //page.getByRole()
        await page.getByRole("link", {name: 'Register'}).click()
        await expect (page.getByRole("link", {name: 'Register'})).toBeVisible()

    //page.getByLabel()
        await page.getByLabel('First name:').fill("John")
        await page.getByLabel('Last name:').fill('hopper')
        await page.getByLabel('Email:').fill('johnhopper@gmail.com')

    
    await page.waitForTimeout(5000)
})

