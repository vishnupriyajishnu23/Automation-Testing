import{test,expect} from '@playwright/test';

test('Like Us On Facebook ',async({browser})=>{
    const context = await browser.newContext();
    const page=await context.newPage()

    await page.goto("https://selenium.qabible.in/window-popup.php");
    const likeFacebook = page.locator("//*[@title='Follow @obsqurazone on Facebook']");
    console.log("Parent page title is : "+await page.title());


    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        likeFacebook.click()
        
    ]
    
    )//multiple task at atime cheyyan annu promise 
    await newPage.waitForLoadState();//loading to new screen wait cheyyan annu
    console.log("Child page title is : "+await newPage.title());
    await newPage.close();
    


    await page.waitForTimeout(3000);

})