import {test,expect} from '@playwright/test';

test('screenshot',async({page})=>{

    await page.goto("https://selenium.qabible.in/form-submit.php")
    await page.screenshot({path:`screenshots/home${Date.now()}.png`,fullPage:true})
    const firstName=page.locator("#validationCustom01")
    await firstName.screenshot({path:`screenshots/firstName${Date.now()}.png`})
    await page.waitForTimeout(3000)
})

test.only('Visual Comparison',async({page})=>{

    await page.goto("https://selenium.qabible.in/form-submit.php")
    await expect(page).toHaveScreenshot("screen1.png")
    await page.waitForTimeout(3000)
})