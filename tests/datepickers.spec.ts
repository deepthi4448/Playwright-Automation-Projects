import{test, expect} from "@playwright/test"

test("datepickers", async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com")

    const datepicker= page.locator("#datepicker")
    await expect(datepicker).toBeVisible()
    //using fill method 
    //datepicker.fill("10/09/2026")


    //using automation script [selecting using cursor]
    await datepicker.click()
    const month= "October"
    const year= "2029"
    const date= "16"

    while(true){
        const presentmonth= await page.locator("[class='ui-datepicker-month']").textContent()


       const presentyear= await page.locator("[class='ui-datepicker-year']").textContent()

        if(presentmonth === month && presentyear === year){
            break
        }
        
        //await page.locator("[data-handler='prev']").click()//clicks the prev button
        await page.locator("[data-handler='next']").click() //click the next button
    }

    const completedates= await page.locator(".ui-datepicker-calendar td").all()//it selects all the dates of that locator 


    for(let dates of completedates){
        const dt= await dates.innerText()//each time it stores one value [1,2,3..]

        if(dt === date){ //16=date
            await dates.click() //if dates are matched we perform click action 
            break
        }
    }


//another type of date picker 2
    const datepicker2  = page.locator("#txtDate").click()
        await page.locator("[data-handler='selectMonth']").click()
        await page.locator("[data-handler='selectYear']").click()
        
        while(true){
            const mm= await page.locator("[class='ui-datepicker-month']").textContent()

            const yy= await page.locator("[class='ui-datepicker-year']").textContent()

            if(mm === month && yy === year){
                break
            } 
            

        }
const alldates= await page.locator("[class='ui-datepicker-calendar']").all()

        for(let dates of alldates){
            const datees= await dates.innerText()

            if(datees === date){
                await dates.click()
                break
            }
        }

    await page.waitForTimeout(5000)
})