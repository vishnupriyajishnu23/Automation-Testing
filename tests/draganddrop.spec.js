import{test,expect} from '@playwright/test';

test('Drag and Drop',async({page})=>{

    await page.goto("https://selenium.qabible.in/drag-drop.php");
    const source = await page.locator("#todrag").locator("span",{hasText:"Draggable n°4"});
    const destination = await page.locator("#mydropzone");
    await source.dragTo(destination);

    await page.waitForTimeout(5000);
})

test.only('Multiple Drag and Drop',async({page})=>{

    await page.goto("https://selenium.qabible.in/drag-drop.php");
    const source = page.locator('span[draggable = "true"]')
    //const source =page.locator("#todrag").locator("span",{hasText:"Draggable n°4"});
    const destination = page.locator("#mydropzone");

    for (let i=0;i<4;i++){
        await source.nth(0).dragTo(destination);
    }

    await page.waitForTimeout(5000);
})