import {Given,When,Then, setDefaultTimeout} from '@cucumber/cucumber';
import {chromium} from '@playwright/test';
import{Pagemanager} from '../../pages/Pagemanager.js';


//setDefaultTimeout(3000)

Given('Login with {string} and {string}',{timeout:20000} ,async function (username,password) {
    //console.log("before first step of each scenario")
    //const browser = await chromium.launch({headless: false});
        //const context=await browser.newContext();
        //this.page=await context.newPage();
        
        //this.pagemanager = new Pagemanager(this.page)
    
    const loginPage=this.pagemanager.getLoginPage()
    await loginPage.navigatePage()
    await loginPage.validateCorrectUsernameandPassword(username,password)

  
});
When('adds {string} to the cart', {timeout:20000},async function (myproduct) {
    const inventoryPage=this.pagemanager.getInventoryPage()
    await inventoryPage.inventoryPageCheck()
    await inventoryPage.productlisting(myproduct)
    await inventoryPage.clickCartIcon()

  
});
Then('verified {string} added to the cart page', {timeout:20000},async function (myproduct) {
    const cartPage=this.pagemanager.getCartPage()
    await cartPage.CartCheck(myproduct)
    await cartPage.MoveCart(myproduct)
  
});
When('user information {string},{string},{string} are filled', {timeout:20000},async function (firstName, lastName, postalCode) {
    const informationPage=this.pagemanager.getYourInformationPage()
    await informationPage.InformationCheck() 
    await informationPage.InformationFill(firstName, lastName, postalCode)
});
Then('Verified the Thank You page', {timeout:20000},async function () {
   const checkout  =this.pagemanager.getCheckout()
   await checkout.CheckPage()
   const thankyoupage  =this.pagemanager.getThankyouPage()
   await thankyoupage.ShowPage()
});
When('Log out from the application', {timeout:20000},async function () {
  const loginPage = this.pagemanager.getLoginPage();
  //await loginPage.logoutPage()
});
