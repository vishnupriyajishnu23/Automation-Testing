import{expect, Locator, Page} from '@playwright/test'
export class LogoutPage{
    page:Page
    burgerMenu:Locator
    logoutLink:Locator

        
    

    constructor(page:Page){
        this.page=page

   this.burgerMenu=page.locator('#react-burger-menu-btn')
    this.logoutLink = page.locator('#logout_sidebar_link')

    
    }
    async logoutcheck(){

        
    this.burgerMenu=this.page.locator('#react-burger-menu-btn')
    await this.burgerMenu.click()
    this.logoutLink = this.page.locator('#logout_sidebar_link')
    await this.logoutLink.click()
    await expect(this.page).toHaveURL("https://www.saucedemo.com")
    console.log("logout successfully")
        }
}
