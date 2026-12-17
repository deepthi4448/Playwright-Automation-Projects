import {test, expect, Locator} from "@playwright/test"
test("verfying mouse actions", async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com")

    const mouse= page.locator(".dropbtn")//.dropbtn is the class name of the pointme stored in mouse variable 
    //button[class='dropbtn'] --using class attribute xpath
    //page.getbyrole("button", {name: 'Point Me'}) --using getbyrole 
    //page.locato("button.dropbtn") --tagname.classname
    //page.locator(".dropbtn") --classname 
    await mouse.hover()

    const mobile= page.locator("//a[text()='Mobiles']")
    //a[text()="Mobile"] --xpath using text
    mobile.hover()
    await expect(mobile).toBeVisible()


    //.dropdown-content a:nth-child(2) --parent to child direction
    await page.waitForTimeout(5000)

})

//for rightclick automation

test("verify rightclick", async ({page}) => {
    await page.goto("https://demo.guru99.com/test/simple_context_menu.html")
    
    //HERE WE CAN USE GETBYTEXT LOCATOR

    await page.getByText("right click me").click({button:"right"})
//alert is something like external page/event 
//so to handle that we have to write/ perform an handler
//to trigger than handler we have to write the page.on method before the action 
    page.on("dialog",async dialog => {
        //this is handler which triggers the alert box 
        //it triggers and event it should be writtern before the action is perform which here it is click()

        console.log(dialog.message())
        //if u want to perform any action u have to write it inside the handler / event trigger

        expect(dialog.message()).toContain("clicked: edit")
        //not we have to click ok button in the alert 
        dialog.accept()
    })



    await page.getByText("Edit").click()

    await page.waitForTimeout(5000)
})




//now for double click button
test("Verifying double click button", async ({page}) => {
    await page.goto("https://demo.guru99.com/test/simple_context_menu.html")

    
page.on("dialog",async dialog => {
        //this is handler which triggers the alert box 
        //it triggers and event it should be writtern before the action is perform which here it is click()

        console.log(dialog.message())
        //if u want to perform any action u have to write it inside the handler / event trigger

        expect(dialog.message()).toContain("You double clicked me.. Thank You..")
        //not we have to click ok button in the alert 
        dialog.accept()
    })
    await page.getByText("Double-Click Me To See Alert").dblclick()
    await page.waitForTimeout(5000)
    
})

//drag and drop action
test.only("verifying drag and drop action", async({page}) =>{

    await page.goto("https://www.playwrightautomation.com/practice.html")
    const rome= page.locator("#drag-rome")
    const italy= page.getByTestId("drop-italy")
    //uses dragto method to perform drag and drop action
    await rome.dragTo(italy)

    const washington= page.locator("#drag-washington")
    const usa = page.getByTestId("drop-usa")

    //using mousehover
    await washington.hover()
    await page.mouse.down()
    await usa.hover()
    await page.mouse.up()

    

    await page.waitForTimeout(5000)

})