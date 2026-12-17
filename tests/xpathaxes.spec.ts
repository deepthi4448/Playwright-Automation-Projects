import{test, expect} from "@playwright/test"

test ("Xpath axes", async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.locator("#name").fill("Deepthi")
    console.log("******************PRECEDING SIBLING**********************")

    console.log(
        //preceding sibling
        
        //SYNTAX
          // tagname[@attribute='value']/preceding-sibling::tagname[@attribute='value']
          // or
          // tagname[@attribute='value']/preceding-sibling::tagname

          await page
          .locator("//input[@id= 'name']/preceding-sibling::label")
          .nth(0)
          .innerText()
    )

    console.log("************************FOLLOWING - SIBLING*****************")
        console.log(
            await page
            .locator("//input[@id= 'name']/following-sibling::label")
            .nth(0)
            .innerText()
        )

        console.log("***********************PARENT*****************************")
        console.log(

            await page
            .locator("//table[@name= 'BookTable']/parent::div")
            .innerText()
        )
        //ancestor
        console.log("*************ANCESTOR**********************")
        page.locator("//table[@name= 'BookTable']/ancestor::div")//returns 14 tags 

        //child 
        console.log("********************CHILD**********************")

        console.log(
            await page
            .locator("//table[@name= 'BookTable']/child::tbody/child::tr")
            .nth(5)
            .innerText()
        )

        //descentdant 
        console.log("**********************DESCENDANT*********************")
        console.log(
            await page
            .locator("//table[@name= 'BookTable']/descendant::th")
            .nth(2)
            .innerText()
        )


        


    await page.waitForTimeout(5000)
})