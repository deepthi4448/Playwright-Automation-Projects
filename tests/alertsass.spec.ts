//okalert box 
import{test, expect} from "@playwright/test"
test("Verifying alerts",async ({page}) => {
    await page.goto("https://demo.automationtesting.in/Alerts.html")
    await expect(page).toHaveURL("https://demo.automationtesting.in/Alerts.html")

    const ok=await page.locator("//a[text()='Alert with OK ']")
    await ok.click()
    page.on("dialog", async dialog => {
        console.log(dialog.type())
        expect(dialog.type()).toContain("alert")
        console.log(dialog.message())
        expect(dialog.message()).toContain("I am an alert box!")
        dialog.accept()
    })
    const okbtn = await page.locator("//button[@class= 'btn btn-danger']").click()
    await page.waitForTimeout(5000)
})

//ok&cancel alert box 
test("Verify ok & cancel alert", async ({page}) => {
    await page.goto("https://demo.automationtesting.in/Alerts.html")
    await expect(page).toHaveURL("https://demo.automationtesting.in/Alerts.html")

    const okcancel= page.locator("//a[text() ='Alert with OK & Cancel ']")
    await okcancel.click()
    page.on("dialog", async dialog => {
        console.log(dialog.type())
        await expect(dialog.type()).toContain("confirm")
        console.log(dialog.message())
        await expect(dialog.message()).toContain("Press a Button !")
        dialog.accept()
    })
    const okcancelbtn = await page.locator("//button[@class='btn btn-primary']").click()
    const mtxt= page.locator("#demo")
    await mtxt.innerText()
    console.log(await mtxt.innerText())
    await expect(mtxt).toHaveText("You pressed Ok")
    await page.waitForTimeout(5000)


})
//textbox alert
test.only("Verify the textbox alert", async ({page}) => {
    await page.goto("https://demo.automationtesting.in/Alerts.html")
    await expect(page).toHaveURL("https://demo.automationtesting.in/Alerts.html")

    const textbox= page.locator("//a[text() ='Alert with Textbox ']")
    await textbox.click()
    page.on("dialog", async dialog => {
        console.log(dialog.type())
        await expect(dialog.type()).toContain("prompt")
        console.log(dialog.message())
        await expect(dialog.message()).toContain("Please enter your name")
        console.log(dialog.defaultValue())
        dialog.accept("Automation Testing user")
    })
    const textalertbtn= page.locator("//button[@class= 'btn btn-info']").click()
    const mtxt= page.locator("#demo1")
    await mtxt.innerText()
    console.log(await mtxt.innerText())
    await expect(mtxt).toHaveText("Hello Automation Testing user How are you today")
    await page.waitForTimeout(5000)
})