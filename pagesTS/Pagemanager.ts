import{LoginPage}from "../pagesTS/LoginPage.ts"
import{InventoryPage}from "../pagesTS/InventoryPage.ts"
import{Checkout}from "../pagesTS/Checkout.ts"
import{CartPage}from "../pagesTS/CartPage.ts"
import{LogoutPage}from "../pagesTS/LogoutPage.ts"
import{Thankyoupage}from "../pagesTS/Thankyoupage.ts"
import{YourInformationPage}from "../pagesTS/YourInformationPage.ts"
import { Page } from "@playwright/test"



export class Pagemanager{

    page:Page
    loginPage:LoginPage
    inventoryPage: InventoryPage
    cartPage:CartPage
    informationPage:YourInformationPage
    checkout:Checkout
    thankyoupage:Thankyoupage
    logoutpage:LogoutPage


    constructor(page:Page){
        this.page=page

        this.loginPage = new LoginPage(page);
        this.inventoryPage=new InventoryPage(page)
        this.cartPage = new CartPage(page)
         this.informationPage=new YourInformationPage(page)
         this.checkout  =new Checkout(page)
         this.thankyoupage  =new Thankyoupage(page)
         this.logoutpage=new LogoutPage(page)

    }
    getLoginPage(){
        return this.loginPage
    }
    getInventoryPage(){
        return this.inventoryPage
    }
    getCartPage(){
        return this.cartPage
    }
    getYourInformationPage(){
        return this.informationPage
    }
    getCheckout(){
        return this.checkout
    }
    getThankyoupage(){
        return this.thankyoupage
    }
    getLogoutPage(){
        return this.logoutpage
    }

}