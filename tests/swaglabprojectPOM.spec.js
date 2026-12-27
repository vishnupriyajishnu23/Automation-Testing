import{test,expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { YourInformationPage } from '../pages/YourInformationPage';
import { Checkout } from '../pages/Checkout';
import { ThankyouPage } from '../pages/Thankyoupage';
import { LogoutPage } from '../pages/Logoutpage';
import { Pagemanager } from '../pages/Pagemanager';


import datafile from "../Utiles/DataFile.json" with{"type":"json"}
//const testObj=JSON.stringify(datafile);
//const obj =JSON.parse(testObj);

for (const obj of datafile){
test(`Login ${obj.TCID}`,async({page})=>{

    test.setTimeout(50000);

    const pagemanager = new Pagemanager(page)
    
    const loginPage=pagemanager.getLoginPage()
    const inventoryPage=pagemanager.getInventoryPage()
    const cartPage=pagemanager.getCartPage()
    const informationPage=pagemanager.getYourInformationPage()
    const checkout=pagemanager.getCheckout()
    const thankyoupage=pagemanager.getThankyouPage()
    const logoutpage=pagemanager.getLogoutPage()



////////////loginpage///////////////
    
    await loginPage.navigatePage()
    await loginPage.validateWrongPassword(obj.uname,obj.invalidpwd)
    await loginPage.validateWrongUsername(obj.invaliduname,obj.pwd)
    await loginPage.validateWrongUsernameandPassword(obj.invaliduname,obj.invalidpwd)
    await loginPage.validateNoUsername(obj.pwd)
    await loginPage.validateNoPassword(obj.uname)
    await loginPage.validateNousernameNoPassword()
    await loginPage.validateCorrectUsernameandPassword(obj.uname,obj.pwd)
    

    /////////////////////inventorypage//////////////////
    
    await inventoryPage.inventoryPageCheck()
    await inventoryPage.countProduct()

    await inventoryPage.AtoZSort()
    await page.waitForTimeout(3000)
    await inventoryPage.ZtoASort()
    await page.waitForTimeout(3000)
    await inventoryPage.LotoHiSort()
    await page.waitForTimeout(3000)
    await inventoryPage.HitoLoSort()
    await page.waitForTimeout(3000)
    await inventoryPage.productlisting(obj.myproduct)
    await page.waitForTimeout(3000)


    ////////////////cartpage///////////////
   
    await cartPage.CartCheck()
    await page.waitForTimeout(3000)
    await cartPage.MoveCart(obj.myproduct)

///////////////informationpage///////////

await informationPage.InformationCheck()
await page.waitForTimeout(3000)
await informationPage.InformationFill(obj.firstName,obj.lastName,obj.postalCode)

//////////////////checkout////////////

await checkout.CheckPage()
await page.waitForTimeout(3000)



///////////////thankyoupage///////////

await thankyoupage.ShowPage()
await page.waitForTimeout(3000)

/////////////////logoutpage////////////

await logoutpage.logoutcheck()
await page.waitForTimeout(3000)

   
    
})
}
