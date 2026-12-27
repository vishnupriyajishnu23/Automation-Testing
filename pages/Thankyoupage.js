import{expect} from '@playwright/test'
export class ThankyouPage{

    constructor(page){
        this.page=page

    
    this.finishButton=page.locator('#finish')
    this.thankyouMessage=page.locator(".complete-header")
    this.backHomeButton=page.locator("#back-to-products")
    
    
    }
    async ShowPage(){
this.finishButton=this.page.locator('#finish')
await this.finishButton.click()
await expect(this.page).toHaveURL("https://www.saucedemo.com/checkout-complete.html")
this.thankyouMessage=await this.page.locator(".complete-header").textContent()
await expect(this.thankyouMessage).toContain("Thank you")
console.log(this.thankyouMessage)
this.backHomeButton=this.page.locator("#back-to-products")
await this.backHomeButton.click()

    }
}