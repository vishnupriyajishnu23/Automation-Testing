import test from "@playwright/test";

test('locators',async({page})=>{
    await page.goto("https://selenium.qabible.in/form-submit.php")
    
    await page.locator("#validationCustom01").fill("vishnu")
    await page.locator(".form-control").nth(1).fill("priya")
    //await page.locator(".form-control").first.fill("priya")
    await page.locator('[placeholder="Username"]').fill("vishnupriya")
    await page.locator('//input[@placeholder ="City"]').fill("tvpm")//xpath locator
    await page.locator('//*[@placeholder ="State"]').fill("kerala")//xpath locator
    await page .getByPlaceholder("Zip").fill("695001")
    await page.waitForTimeout(50000)


})
