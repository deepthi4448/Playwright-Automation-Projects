import{test, expect, chromium} from "@playwright/test"

test("Multiple tabs", async({}) =>{
    const browser= await chromium.launch()//writing our own page and launching it 
    const context= await browser.newContext()//adding the browser context in the var
    const page= await context.newPage()//adding the context into our page var

    await page.goto("https://testautomationpractice.blogspot.com/")

    //storing the new tab context as array into a new tab array  
    const [newtab] = await Promise.all([
    context.waitForEvent('page'), //performing waitforevent and click function at a time
    page.getByText("New Tab").click()])


    //checking context length [like how many pages are there]
    const pages= context.pages()
    console.log(pages.length)

    //now displaying the pages using index values as they are stored in array
    /*console.log(await pages[0].title())//displaying title
    console.log(await pages[1].title())*/


    //another way of printing title of the page
    console.log(await page.title())
    console.log(await newtab.title())


    //popup event
    const [newpages] = await Promise.all([
        page.waitForEvent('popup'),
        page.locator("#PopUp").click(),
        
    ])
    console.log(await newpages.title())//displaying the titles of the windows 

    await newpages.getByText("Get started").click()




    await page.waitForTimeout(5000)
})