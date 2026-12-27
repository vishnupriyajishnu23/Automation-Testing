import{expect, Locator, Page} from '@playwright/test'
export class YourInformationPage{
    page:Page
    checkOutButton:Locator
    firstName:Locator
    lastName:Locator
    postalCode:Locator

    constructor(page:Page){
        this.page=page

    this.checkOutButton =this.page.locator("#checkout")
    this.firstName=page.locator('#first-name')
    this.lastName=page.locator('#last-name')
    this.postalCode=page.locator("#postal-code")
    
    
    }
    async InformationCheck(){
    this.checkOutButton =this.page.locator("#checkout")
    await this.checkOutButton.click()
    await expect(this.page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html')
      
    
    }

    
    async InformationFill(firstName:string,lastName:string,postalCode:string){
    this.firstName=this.page.locator('#first-name')
    await this.firstName.fill(firstName)
    this.lastName=this.page.locator('#last-name')
    await this.lastName.fill(lastName)
    this.postalCode=this.page.locator('#postal-code')
    await this.postalCode.fill(postalCode)
    }
}