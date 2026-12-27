import{test,expect} from '@playwright/test';

test('Demoqa frames',async({page})=>{
    await page.goto("https://demoqa.com/frames")
    const frame = page.frameLocator("@frame1")
    const heading = await frame.locator("#sampleHeading").textContent()
    console.log(heading)

    await page.waitForTimeout(2000)

})