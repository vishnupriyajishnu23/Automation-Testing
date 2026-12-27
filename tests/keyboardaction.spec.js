import {test,expect} from '@playwright/test';

test('Keyboard Action',async({page})=>{

    await page.goto("https://selenium.qabible.in/form-submit.php"); 

    const firstName=page.locator("#validationCustom01")
    const lastName=page.locator("#validationCustom02")
    const zip=page.locator("#validationCustom05")

    await firstName.focus()
    await page.keyboard.type("vishnu")
    await page.keyboard.press("Control+A")//select all the text in the field
    await page.keyboard.press("Control+C")//copy the text in the field
    
    await lastName.focus()
    await page.keyboard.press("Control+V")//paste the text in the field
    await page.keyboard.press("Enter")

    await page.waitForTimeout(3000);
})