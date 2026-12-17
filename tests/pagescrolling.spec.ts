import {test , expect} from "@playwright/test"

test("Scrolling by pixels", async ({page}) => {
    await page.goto("https://www.worldometers.info/geography/flags-of-the-world/")
    //triggering event 
    await page.evaluate (() => {
        //window.scrollBy(0, 3000)//scrolls from current position vertically using y - axis (0, y)
        window.scrollTo(0, 3000) //scrolls from starting position 
    })


    const position= await page.evaluate(() => window.scrollY) //to know the current position
    expect(position).toBe(3000)

    console.log("Current position", position)
    await page.waitForTimeout(5000)
})

test("Scroll to particular element ", async ({page}) => {
    await page.goto("https://www.worldometers.info/geography/flags-of-the-world/")

    const samoa = page.getByAltText("Flag of Samoa")
    await samoa.scrollIntoViewIfNeeded()

    expect(samoa).toBeVisible()

    await page.waitForTimeout(5000)
})

test("Scroll to bottom of the page ", async ({page}) => {
    await page.goto("https://www.worldometers.info/geography/flags-of-the-world/")


    await page.evaluate(() => 
        window.scrollTo(0, document.body.scrollHeight) //complete web page scrollheight move to bottom of the page

    )

    await page.keyboard.press("End")

    await expect(page.getByAltText("Worldometer Logo").last()).toBeVisible()
    await page.waitForTimeout(3000)//to slow down 

    //to scroll up 
    //await page.evaluate(() => window.scrollTo(0, -document.body.scrollHeight))
    //or 
    await page.evaluate(() => window.scrollTo(0,0))

    await page.waitForTimeout(5000)
})


//lazy loading or infinite scrolling 
test.only("lazy loading or infinite scrolling ", async ({page}) => {
    await page.goto("https://www.booksbykilo.in/new-books?pricerange=201to500")
    let prevheight= 0

    while(true){
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))

        let currentheight= await page.evaluate(() => 
            
        {
            return document.body.scrollHeight
        })
    

    console.log("prev height = ", prevheight)
    console.log("current height = " ,currentheight)
        if(prevheight===currentheight){
            break
        }
        prevheight===currentheight
    }

    await page.waitForTimeout(5000)
})


