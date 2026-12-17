  import {test , expect} from "@playwright/test"
const searchitems = ["Laptop", "Smartphone", "ran", "monitor"]
/*  
for(let item of searchitems) {
  test(`searching products test: ${item}`,async({page}) => {
        await page.goto("https://demowebshop.tricentis.com/")
        await page.locator("input[value= 'Search store']").fill(item)
        await page.locator("input[value='Search']").click()

        expect(await page.locator("h2 a").innerText()).toContain(item)
  })
}

*/

searchitems.forEach((item) => 
{
 test(`searching products test: ${item}`, async({page}) => {
    await page.goto("https://demowebshop.tricentis.com/")
    await page.locator("input[value= 'Search store']").fill(item)

    await page.locator("input[value='Search']").click()

    expect(await page.locator("h2 a").innerText()).toContain(item)
 })   
})


