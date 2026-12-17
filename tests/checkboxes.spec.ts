import{test, expect} from "@playwright/test"
test("verifying checkbox", async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com")
    //launching the url
    const days: string[]= ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
//storing the checkboxes into a array days[]
    const checkboxes = days.map(day => page.getByLabel(day))
//map() converts it into locators 
//getbylabel finds the checkbox using the label day
//it returns a new array of 7 locators , one per checkbox
    expect(checkboxes.length).toBe(7)
    //confirms the length to be 7 locators 7checkboxes not more or less

//check all the 7 checkboxes 
    for(const checkbox of checkboxes){
        await checkbox.check()
        await expect(checkbox).toBeChecked()
    }
//ass1 toggle each checkbox state
    for(const checkbox of checkboxes){//loop through every checkbox again
        if(await checkbox.isChecked()){//ask playwrightthe current checked state of this checkbox 
            await checkbox.uncheck()//if its currently checked , uncheck it 

            await expect(checkbox).not.toBeChecked()//assert it is now unchecked
        }else{
            await checkbox.check()//if its currently unchecked , checkit 
            await expect(checkbox).toBeChecked() //assert it is now check
        }
    }

//ass2
//uncheck all , then check a subset using slicling 

for(const checkbox of checkboxes){
    await checkbox.uncheck()
    await expect(checkbox).not.toBeChecked()
}

const subset = checkboxes.slice(-3)

for(const checkbox of subset){
    await checkbox.check()
    await expect(checkbox).toBeChecked()
}

for (const checkbox of checkboxes){
    await checkbox.uncheck()
    await expect(checkbox).not.toBeChecked()
}

//random checking 
const random = [...checkboxes].sort(() => Math.random() - 0.5)
for(const checkbox of random.slice(0,3)){
    await checkbox.check()
    await expect(checkbox).toBeChecked()
}

await page.waitForTimeout(3000)
})