import {test, expect} from "@playwright/test"
test("verifying alerts", async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com")
    await expect(page).toHaveURL("https://testautomationpractice.blogspot.com")
    page.on("dialog", async dialog => {
        console.log(dialog.type())
        expect(dialog.type()).toContain("alert")
        console.log(dialog.message())
        expect(dialog.message()).toContain("I am an alert box!")
        dialog.accept()  
    })
    const simplealert= page.locator("#alertBtn")
    await simplealert.click()
    await page.waitForTimeout(5000)
})


test("confirmation alert verifying", async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com")
    await expect(page).toHaveURL("https://testautomationpractice.blogspot.com")
    page.on("dialog", async dialog => {
        console.log(dialog.type())//prints the type of btn
        expect(dialog.type()).toContain("confirm")//verifys the type of btn
        console.log(dialog.message())//prints the dialog message
        expect(dialog.message()).toContain("Press a button!")//it verifys the dialog message
        dialog.accept()  //it accepts the alert 
        //dialog.dismiss()//it dismisses the alert
    })
    const confrimlert= page.locator("#confirmBtn")
    await confrimlert.click()//clicks the btn action is performed
    const mtxt= page.locator("#demo")//id = demo for You pressed OK!
    await mtxt.innerText()//method used to get the elements inner text
    console.log(await mtxt.innerText())//prints the innertext 
    await expect(mtxt).toHaveText("You pressed OK!")//it verifys the text element text
    await page.waitForTimeout(5000)
})

test.only("Prompt alert", async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com")
    await expect(page).toHaveURL("https://testautomationpractice.blogspot.com")
    page.on("dialog", async dialog => {
        console.log(dialog.type())//prints the type of btn
        expect(dialog.type()).toContain("prompt")//verifys the type of btn
        console.log(dialog.message())//prints the dialog message
        expect(dialog.message()).toContain("Please enter your name:")//it verifys the dialog message
        console.log(dialog.defaultValue())
        dialog.accept("John")  //it accepts the alert 
        //dialog.dismiss()//it dismisses the alert
    })
    const promptalert= page.locator("#promptBtn")
    await promptalert.click()
    const txt1 = page.locator("#demo")
    console.log(await txt1.innerText())
    await expect(txt1).toHaveText("Hello John! How are you today?")

    await page.waitForTimeout(5000)
})

//ass
//