import{expect} from '@playwright/test'
export class Checkout{

    constructor(page){
        this.page=page

    this.continueButton=page.locator("#continue")
    }
    async CheckPage(){
     this.continueButton=this.page.locator("#continue")
    await this.continueButton.click()
    await expect(this.page).toHaveURL("https://www.saucedemo.com/checkout-step-two.html")
    }
}