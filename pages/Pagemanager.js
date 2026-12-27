import { LoginPage } from "./LoginPage.js";
import { InventoryPage } from "./InventoryPage.js";
import { CartPage } from "./CartPage.js";
import { YourInformationPage } from "./YourInformationPage.js";
import { Checkout } from "./Checkout.js";
import { ThankyouPage } from "./Thankyoupage.js";
import { LogoutPage } from "./Logoutpage.js";
export class Pagemanager{
    constructor(page){
        this.page=page

        this.loginPage = new LoginPage(page);
        this.inventoryPage=new InventoryPage(page)
        this.cartPage = new CartPage(page)
         this.informationPage=new YourInformationPage(page)
         this.checkout  =new Checkout(page)
         this.thankyoupage  =new ThankyouPage(page)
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
    getThankyouPage(){
        return this.thankyoupage
    }
    getLogoutPage(){
        return this.logoutpage
    }

}