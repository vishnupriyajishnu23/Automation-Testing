import{expect, Locator, Page} from '@playwright/test'
export class LoginPage{
    page:Page
    username:Locator
    password:Locator
    loginBtn:Locator
    errorMsg:Locator
    constructor(page:Page){
        this.page=page

    this.username = page.locator("#user-name")
    this.password = page.locator("#password")
    this.loginBtn=page.locator("#login-button")
    this.errorMsg=page.locator('[data-test="error"]')
    
    
    }
    async navigatePage(){
    await this.page.goto("https://www.saucedemo.com")
    }

    async validateWrongPassword(validUsername:string,invalidPwd:string){
        await this.page.reload()
        await this.username.fill(validUsername)
            await this.password.fill(invalidPwd)
            await expect(this.errorMsg).not.toBeVisible();//error invisible
            await this.loginBtn.click()
            await expect(this.errorMsg).toBeVisible();//error visisble
            const errorText=await this.errorMsg.textContent();
            await expect(this.errorMsg).toHaveText('Epic sadface: Username and password do not match any user in this service')
            await expect (errorText).toContain('Username and password do not match')
        
    }

    async validateWrongUsername(invalidUsername:string,validPwd:string){
         await this.page.reload()
            await this.username.fill(invalidUsername)
            await this.password.fill(validPwd)
            await expect(this.errorMsg).not.toBeVisible();//error invisible
            await this.loginBtn.click()
            await expect(this.errorMsg).toBeVisible();//error visisble
            const errorText1=await this.errorMsg.textContent();
            await expect(this.errorMsg).toHaveText('Epic sadface: Username and password do not match any user in this service')
            await expect (errorText1).toContain('Username and password do not match')
        
    }
    async validateWrongUsernameandPassword(invalidUsername:string,invalidPwd:string){
        await this.page.reload()
            await this.username.fill(invalidUsername)
            await this.password.fill(invalidPwd)
            await expect(this.errorMsg).not.toBeVisible();//error invisible
            await this.loginBtn.click()
            await expect(this.errorMsg).toBeVisible();//error visisble
            const errorText2=await this.errorMsg.textContent();
            await expect(this.errorMsg).toHaveText('Epic sadface: Username and password do not match any user in this service')
            await expect (errorText2).toContain('Username and password do not match')
    }
    async validateNoUsername(validPwd:string){
        await this.page.reload()
            await this.password.fill(validPwd)
            await expect(this.errorMsg).not.toBeVisible();
            await this.loginBtn.click()
            await expect(this.errorMsg).toBeVisible();
            const errorText3=await this.errorMsg.textContent();
            await expect (this.errorMsg).toHaveText("Epic sadface: Username is required")
            await expect (errorText3).toContain("Username is required")
            
    }
    async validateNoPassword(validUsername:string){
        await this.page.reload()
            await this.username.fill(validUsername)
            await expect(this.errorMsg).not.toBeVisible();
            await this.loginBtn.click()
            await expect(this.errorMsg).toBeVisible();
            const errorText4=await this.errorMsg.textContent();
            await expect (this.errorMsg).toHaveText("Epic sadface: Password is required")
            await expect (errorText4).toContain("Password is required")
    }
    async validateNousernameNoPassword(){
        await this.page.reload()
    await expect(this.errorMsg).not.toBeVisible();
    await this.loginBtn.click()
    await expect(this.errorMsg).toBeVisible();
    const errorText5=await this.errorMsg.textContent();
    await expect (this.errorMsg).toHaveText("Epic sadface: Username is required")
    await expect (errorText5).toContain("Username is required")

    }
    async validateCorrectUsernameandPassword(validUsername:string,validPwd:string){
        await this.page.reload()
            await this.username.fill(validUsername)
            await this.password.fill(validPwd)
        
            await this.page.waitForTimeout(3000)
            await this.loginBtn.click()
    }

}
