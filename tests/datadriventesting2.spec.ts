import {test, expect} from "@playwright/test"

const logindata = [
    ["sunitha1234@example.com", "test123", "valid"],
    ["invaliduser@example.com", "test321", "invalid"],
    ["validuser@example.com", "testxyz", "invalid"],
    ["", "", "invalid"],
];

test.describe("login data driven testing", async() => {
    for(const [email, paassword, validity] of logindata) {
        test(`Login test for ${email} and ${paassword}`, async ({page}) => {

            await page.goto("https://demowebshop.tricentis.com/login")

            await page.locator("#Email").fill(email)
            await page.locator("#Password").fill(paassword)
            await page.locator("input[value= 'Log in']").click()

            if(validity.toLowerCase() === "valid"){
                const logoutLink= page.locator('a[href="/logout"]')
                await expect(logoutLink).toBeVisible({timeout : 5000})

            }else{
                const errormsg= page.locator(".validation-summary-errors")
                await expect(errormsg).toBeVisible({ timeout: 5000})

                await expect(page).toHaveURL("https://demowebshop.tricentis.com/login")
            }
        })
    }
})