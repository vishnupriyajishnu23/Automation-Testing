import {test,expect} from "@playwright/test";

test.only('select multiple input from dd',async({page})=>{

    await page.goto("https://selenium.qabible.in/select-input.php")
    const dropdown2 = page.locator("#multi-select-field")
    await dropdown2.click();
    await dropdown2.press("Control+Home")
    for(let i=0;i<2;i++){
    await dropdown2.press("Control+Space")
    await dropdown2.press("Control+ArrowDown")
    }
    //await dropdown2.press("Control+Space")
    //await dropdown2.press("Control+ArrowDown")
    //await dropdown2.press("Control+Space")

    const selectedOptions= await dropdown2.locator('option:checked').allTextContents();
    console.log(selectedOptions)



    await page.waitForTimeout(3000)
})