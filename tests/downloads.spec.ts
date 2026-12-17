import{test, expect} from "@playwright/test"
import fs from "fs"

test("download file", async ({page}) => {
    //navigation
    await page.goto("https://testautomationpractice.blogspot.com/p/download-files_25.html")

    //text input locator
    await page.locator("#inputText").fill("Testing")

    //downloadbtn locator
    await page.locator("#generateTxt").click()


    //wait for event and click event should happen at a time 
    const [download]= await Promise.all([ //creates a event using download array to trigger two events at a time and store
        page.waitForEvent("download"),
        page.locator("#txtDownloadLink").click()
    ])//this stores the file in an array format in a variable named download 

    console.log(download.suggestedFilename())//displays the default file name in the console
    await expect(download.suggestedFilename()).toContain("info.txt")//verfiying the filename


    //saving that file in customizable name 
    const path = "download/deepthi.txt"

    //to save 
    await download.saveAs(path)

    //using fs [file system module]
    //go to up and add import fs from "fs"

    //[4 mthods are there in fs: existsSync, unlinkSync, readfileSync, writefileSync]

    //checking the file exists or not 
    expect(fs.existsSync(path)).toBeTruthy()

    //removing 
    fs.unlinkSync(path)
    expect(fs.existsSync(path)).toBeFalsy()
 
    //timeout
    await page.waitForTimeout(5000)

    
})
