import test from "@playwright/test";

test("first test",async({browser})=>{
    const context = await browser.newContext()
    const page =await context.newPage()
    await page.goto("https://www.google.com/")
    

})
test.only("second test",async({browser})=>{
    const context = await browser.newContext()
    const page =await context.newPage()
    await page.goto("https://www.amazon.com/")
    

})
