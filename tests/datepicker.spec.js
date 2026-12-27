import{test,expect} from '@playwright/test';

test('Date Picker',async({page})=>{
    await page.goto("https://selenium.qabible.in/date-picker.php");
    const singleCalender = page.locator("#single-input-field");
    await singleCalender.click();

    await page.locator('.datepicker-days').locator('th.datepicker-switch').click();
    await page.locator('.datepicker-months').locator('th.datepicker-switch').click();
    
    const year = 1955;
    const month = 11;
    const date = 20;

    while(true){
    const yearRange = await page.locator('.datepicker-years').locator('th.datepicker-switch').textContent();
    console.log(yearRange);
    
    const startYear = yearRange.split('-')[0];
    const endYear = yearRange.split('-')[1];
    console.log (startYear + " - "+ endYear);


    if (year>=startYear && year<=endYear)
    {
        break;


    }
    else if(year<=startYear)
    {
        await page.locator('.datepicker-years').locator('th.prev').click()

    }
    else
    {
        await page.locator('.datepicker-years').locator('th.next').click()
    }
}
await page.locator('span.year',{hasText : year}).click();
await page.waitForTimeout(3000);
await page.locator('.datepicker-months').locator('.month').nth(month-1).click()//only this strict mode violation error occur
await page.waitForTimeout(3000);
await page.locator('.datepicker-days').locator('.day:not(.new)',{hasText:new RegExp(`^${date}$`) }).click();


const selectedDate = await singleCalender.inputValue();
console.log(selectedDate);
//assertion-to contain,text,value same


    await page.waitForTimeout(3000);
    



})