import {test,expect} from '@playwright/test';

test ('Select Input',async({page})=>{


    await page.goto("https://selenium.qabible.in/select-input.php");

    const singleInputField = page.locator("#single-input-field");
    await singleInputField.selectOption("Red")

    const msg=page.locator('#message-one');
    await expect(msg).toBeVisible();
    const msg1=await msg.textContent();
    
    await expect(msg1).toContain("Selected Color : Red");
    console.log(msg1)

    await page.waitForTimeout(2000)

})

test ('Multiple Input',async({page})=>{

    await page.goto("https://selenium.qabible.in/select-input.php");
    const multipleInput = page.locator("#multi-select-field");
    //await multipleInput.selectOption(["Red","Green"]);

    await multipleInput.focus()
    await page.keyboard.press("Control+ArrowDown")
    await multipleInput.click()
    /*
    await multipleInput.selectOption("Red");
    await multipleInput.selectOption("Green");
    await page.keyboard.up("Control")
    */

    const getFirstSeected =page.locator("#button-first")
    await getFirstSeected.click()

    const getSelectedMsg =page.locator("#message-two")
    const firstMessageText = await getFirstSelected.textContent()
    console.log(firstMessageText)

    await expect(getSelectedMsg).toBeVisible();
    await expect(getSelectedMsg).toHaveText("First selected color is : Red")
    await expect(firstMessageText).toContain("Red")

    const isVisibleCheck=await getSelectedMsg.isVisible()
    console.log(isVisibleCheck)

    console.log("first selected Message is : "+firstMessageText)
    await page.waitForTimeout(2000)

})

