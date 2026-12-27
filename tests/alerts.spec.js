import{test,expect} from '@playwright/test';

test('Confirm box',async({page})=>{


    await page.goto("https://selenium.qabible.in/javascript-alert.php");
    const confirmBtn=page.getByRole('Button',{name:'Click me!'});


    page.on('dialog',async dialog=>{
        await page.waitForTimeout(3000);
        console.log(await dialog.message());
        console.log(await dialog.type());
        //await dialog.accept();//need to do in any dialog box
        await dialog.dismiss();
        
    })
    await confirmBtn.nth(1).click();
    
    await page.waitForTimeout(3000);
})

test.only('Prompt box',async({page})=>{

    await page.goto("https://selenium.qabible.in/javascript-alert.php");
    const promptBtn=page.getByRole('Button',{name:'Click for prompt box'});

    page.on('dialog',async dialog=>{
        await page.waitForTimeout(3000);
        console.log(dialog.defaultValue());
        await dialog.accept("vishnu");//need to do in any dialog box
        
        
        
    })
    await promptBtn.click();

    await page.waitForTimeout(3000);
})