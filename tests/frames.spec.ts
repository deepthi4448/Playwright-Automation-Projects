import{test, expect} from "@playwright/test"
test("verifying frames", async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/")
    //frames return array of frames
    const frames= page.frames()
    console.log(frames.length)//it returns array of frames 
    //using page.frame method 
    const frame1= page.frame({url:"https://ui.vision/demo/webtest/frames/frame_1"})//it returns frame object
    if(frame1){
        await frame1.locator("[name='mytext1']").fill("HEY!")
    }
    else{
        console.log("frame not found")
    }

    //frame 2 using page.frame locator

    await page.frameLocator("[src='frame_2.html']").locator("[name='mytext2']").fill("HELLO!")

    const frame3= page.frameLocator("[src='frame_3.html']")// storing 3rd frame locator in frame3 variable
    await frame3.locator("[name='mytext3']").fill("HEYY!!!")//here it locates input field and fills the input data 
    const innerframe= frame3.frameLocator("iframe")//storing iframe[another frame or nested frame ] locator in innerframe variable 
    const radiobtn2 = innerframe.locator("#i9")
    await radiobtn2.click()    
    await expect(radiobtn2).toBeChecked()


    //checkbox
    const boxes: string[] = ["Web Testing", "Form Autofilling", "General Web Automation"] //creating a array boxes to store the checkbox names 

    const checkbox = boxes.map(boxes => innerframe.getByRole("checkbox", {name: boxes}))//mapping the boxes array to the checkbox.locator using getbyrole checkbox 

    expect(checkbox.length).toBe(3)//verifying the length of the checkboxes 

    for(const n of checkbox){
        await n.check()
        await expect(n).toBeChecked()
    }

    const nextbtn= innerframe.getByText("Next")
    
    await nextbtn.click()

    await page.frameLocator("[src='frame_4.html']").locator("[name='mytext4']").fill("HEYY")
    await page.frameLocator("[src='frame_5.html']").locator("[name='mytext5']").fill("HEYY@")



    
    await page.waitForTimeout(5000)
})