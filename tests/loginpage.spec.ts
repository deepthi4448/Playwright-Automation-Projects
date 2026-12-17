import{test, expect} from "@playwright/test"
test("Login page", async ({page}) => {
    await page.goto("https://demo.guru99.com/V4/index.php")
     //it verifies the url 
    await page.waitForLoadState('load')// it is a mannual loading statement which means we are giving time mannually
    expect(page).toHaveURL("https://demo.guru99.com/V4/index.php")
    
     //it is important when an action is performed and if there is an assertion [assertion means expect]
    //entering username 
    const username = page.locator("input[name= 'uid']")
    await username.fill("mngr666655")
    await expect (username).toHaveValue("mngr666655") //we wrote assertion to check the username is correct or not
    //entering password 
    const password = page.locator("input[name= 'password']")
    await password.fill("qanaqyq")
    await expect (password).toHaveValue("qanaqyq")

    //locator for login button
    const login= page.locator("input[type= 'submit']").click()
    //page.getByRole("button",{name:'LOGIN'})
    await expect (page).toHaveURL("https://demo.guru99.com/V4/manager/Managerhomepage.php")
    //validate after login
    await expect(page.getByText('Manger Id : mngr666655')).toContainText('Manger Id')
    //using CSS locators 
    await expect(page.locator("td[style= 'color: green']")).toContainText("Manger Id")
    await page.waitForTimeout(5000)
})