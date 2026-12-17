import{test, expect, chromium} from "@playwright/test"

test("Tracing", async({}, testInfo) => {
    const browser= await chromium.launch()
    const context = await browser.newContext()

    await context.tracing.start({
        screenshots: true,
        snapshots: true,
        sources: true
    })

    const page = await context.newPage()
    await page.goto("https://www.demoblaze.com/index.html")

    const login = await page.locator("#login2").click()

    await page.locator("#loginusername").fill("deepthi123")
    await page.locator("#loginpassword").fill("1234")
    await page.getByRole("button",{name:'Log in'}).click()
    const welcome = page.getByText("Welcome deepthi123")
    await expect(welcome).toBeVisible()

    const tracepath = `traces/trace_${Date.now()}.zip`

    await context.tracing.stop({path: tracepath})

    testInfo.attach('trace', {
        path: tracepath,
        contentType: 'application/zip',
    })
    await page.waitForTimeout(5000)
})