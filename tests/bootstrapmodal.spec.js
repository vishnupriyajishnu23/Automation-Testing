import{test,expect} from '@playwright/test';

test.only ('Single Model',async({page})=>{
    await page.goto("https://selenium.qabible.in/bootstrap-modal.php");
    const singleModelBtn = page.getByRole('Button',{name:'Launch modal'});
    await singleModelBtn.nth(0).click();

    const modal = page.locator('#exampleModalCenter')
    const closeBtn = modal.locator(".btn.btn-secondary");
    await closeBtn.click();
    //locator chaining

    await page.waitForTimeout(3000);

})

test ('Multiple Model',async({page})=>{

    await page.goto("https://selenium.qabible.in/bootstrap-modal.php");
    const multipleModelBtn = page.getByRole('Button',{name:'Launch modal'});
    await multipleModelBtn.nth(1).click();

    await page.waitForTimeout(3000);
})