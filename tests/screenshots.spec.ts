import{test, expect} from "@playwright/test"

//hooks we use here are beforall, after 
//test.beforeEach

test.beforeEach(async({page})=> {
    await page.goto("https://www.worldometers.info/geography/flags-of-the-world/")
//here we are using beforeeach hook so that before executing the tests first only it should launch the website  
})


test("screenshots",async ({page}) => {
    await page.screenshot({path: 'screenshot/image1.png'})

    //here path: 'foldername/filename.png'
}) 

test("Screenshots full page", async ({page}) => {
    await page.screenshot({path: 'screenshotfullpage/image1.png', fullPage: true})

    //here after giving path we use fullpage:true method to capture full page ss
})

test("Screenshots mask test ", async ({page}) => {
    const mask= page.getByText("Albania")
    await page.screenshot({
        path: 'screenshotmasking/image1.png',
        mask: [mask]
    })

    //here mask: [mask] masks the text used 
})

test("screenshot after scrolling ", async({page}) => {
    await page.evaluate(() => 
        window.scrollBy(0,3000)
    )

    await page.screenshot({path: 'screenshotscroll/image1.png'})


    //here it scrolls and takes screenshots 
})

test.only("Screenshots at small clip", async({page}) => {
    await page.screenshot({
        path: 'screenshotsmallclip/image1.png',
        clip:{
            x: 80, y:200, width:600, height: 400
        }
    })

    //here it takes screenshot in small clips using x,y,width,height
})

test.only("screenshots only jpeg", async ({page}) => {
    const angola = page.getByAltText("Flag of Angola")
    await angola.screenshot({
        path: 'screenshotonlyjpeg/image1.jpeg',
        type: 'jpeg',
        quality:90
    })

    //here we are saving this as a jpeg format and only image
})

test.only("Screenshots with transparent background ", as)


