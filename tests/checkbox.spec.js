import {test ,expect } from"@playwright/test";

test('Home @login',async({page})=>{

await page.goto("https://selenium.qabible.in/index.php")
const inputform =page.getByRole("link",{name:"Input Form"})
await inputform.click()
const checkboxDemo =page.getByText("Checkbox Demo")
await checkboxDemo.click()
const singleCheckboxDemo =page.locator("#gridCheck")
await singleCheckboxDemo.check()
//const checkBoxOne =page.locator("#gridCheck")
//await checkBoxOne.check()
await expect(singleCheckboxDemo).toBeChecked()
const singleCheckboxDemoResult =await singleCheckboxDemo.isChecked()
console.log(singleCheckboxDemoResult + " : CheckBox TestCase Passed")
//await expect (singleCheckboxDemoResult).toBeTruthy()
await singleCheckboxDemo.uncheck()
const singleCheckboxDemoResult2 =await singleCheckboxDemo.isChecked()
console.log(singleCheckboxDemoResult2 + " : Uncheck CheckBox TestCase Passed")
await expect (singleCheckboxDemoResult2).toBeFalsy()
await page.waitForTimeout(2000)
})