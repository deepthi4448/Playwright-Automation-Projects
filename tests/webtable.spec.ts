import{test, expect} from "@playwright/test"
test ("Web tables", async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/")

    const table= page.locator("[name='BookTable'] tbody")
    await expect(table).toBeVisible()

    //count of rows  
    //const rows = await page.locator("[name= 'BookTable'] tbody tr").all()

    //console.log("no of rows = ", rows)

    const rows = table.locator("tr")

    //console.log(`no of rows = ${await rows.count()} `)

    expect(await rows.count()).toBe(7)

    //count columns number 
    //const columns= rows.locator("th")

    const columns = page.locator("[name= 'BookTable'] tbody tr th")
    expect(await columns.count()).toBe(4)

    //reading data from 4th row index - 3
    const row4 = rows.nth(3).locator("td")
    const row4text= await row4.allInnerTexts()//returns visible inner text 

    //console.log("row4 text = ", row4text)
    //another way to display text 
    for(let eletext of row4text){
        console.log(eletext)
    }

    //complete table data without table header
    const allrows= await page.locator("[name= 'BookTable'] tbody tr").all()
    for(const row of allrows.slice(1)){//removes the heading row of table 
        const alltext = await row.locator("td").allInnerTexts() //stores the rows text 
        console.log("text in each cell = ", alltext) //displays the rows text 
        console.log(alltext.join("\t"))//adds the space to each element
    }

    await page.waitForTimeout(5000)
})
