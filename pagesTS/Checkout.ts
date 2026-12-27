import{expect, Locator, Page} from '@playwright/test'
export class Checkout{
    page:Page
    continueButton:Locator

    constructor(page:Page){
        this.page=page

    this.continueButton=page.locator("#continue")
    }
    async CheckPage(){
     this.continueButton=this.page.locator("#continue")
    await this.continueButton.click()
    await expect(this.page).toHaveURL("https://www.saucedemo.com/checkout-step-two.html")
    }
}