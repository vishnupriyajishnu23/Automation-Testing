import{expect, Locator, Page} from '@playwright/test'
export class Thankyoupage{
    page:Page
    finishButton:Locator
    thankyouMessage:Locator
    backHomeButton:Locator

    constructor(page:Page){
        this.page=page

    
    this.finishButton=page.locator('#finish')
    this.thankyouMessage=page.locator(".complete-header")
    this.backHomeButton=page.locator("#back-to-products")
    
    
    }
    async ShowPage(){
this.finishButton=this.page.locator('#finish')
await this.finishButton.click()
await expect(this.page).toHaveURL("https://www.saucedemo.com/checkout-complete.html")
const thankyouMessage=await this.page.locator(".complete-header").textContent()
await expect(thankyouMessage).toContain("Thank You")
console.log(thankyouMessage)
this.backHomeButton=this.page.locator("#back-to-products")
await this.backHomeButton.click()

    }
}