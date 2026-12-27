import{test,expect} from '@playwright/test';

test("Login",async({page})=>{

    test.setTimeout(50000);

    await page.goto("https://www.saucedemo.com")

    const username = page.locator("#user-name")
    const password = page.locator("#password")
    const loginBtn=page.locator("#login-button")
    const errorMsg=page.locator('[data-test="error"]')

//wrong password
    await username.fill("standard_user")
    await password.fill("hhdbceygb")
    await expect(errorMsg).not.toBeVisible();//error invisible
    await loginBtn.click()
    await expect(errorMsg).toBeVisible();//error visisble
    const errorText=await errorMsg.textContent();
    await expect(errorMsg).toHaveText('Epic sadface: Username and password do not match any user in this service')
    await expect (errorText).toContain('Username and password do not match')

//wrong username

    await page.reload()
    await username.fill("jhwebc")
    await password.fill("secret_sauce")
    await expect(errorMsg).not.toBeVisible();//error invisible
    await loginBtn.click()
    await expect(errorMsg).toBeVisible();//error visisble
    const errorText1=await errorMsg.textContent();
    await expect(errorMsg).toHaveText('Epic sadface: Username and password do not match any user in this service')
    await expect (errorText1).toContain('Username and password do not match')


    //wrong username and password
    await page.reload()
    await username.fill("jhwebc")
    await password.fill("sthvvtb")
    await expect(errorMsg).not.toBeVisible();//error invisible
    await loginBtn.click()
    await expect(errorMsg).toBeVisible();//error visisble
    const errorText2=await errorMsg.textContent();
    await expect(errorMsg).toHaveText('Epic sadface: Username and password do not match any user in this service')
    await expect (errorText2).toContain('Username and password do not match')

    //no password
    
    await page.reload()
    await password.fill("secret_sauce")
    await expect(errorMsg).not.toBeVisible();
    await loginBtn.click()
    await expect(errorMsg).toBeVisible();
    const errorText3=await errorMsg.textContent();
    await expect (errorMsg).toHaveText("Epic sadface: Username is required")
    await expect (errorText3).toContain("Username is required")
    
    //no password
    await page.reload()
    await username.fill("standard_user")
    await expect(errorMsg).not.toBeVisible();
    await loginBtn.click()
    await expect(errorMsg).toBeVisible();
    const errorText4=await errorMsg.textContent();
    await expect (errorMsg).toHaveText("Epic sadface: Password is required")
    await expect (errorText4).toContain("Password is required")

    //no username no password
    await page.reload()
    await expect(errorMsg).not.toBeVisible();
    await loginBtn.click()
    await expect(errorMsg).toBeVisible();
    const errorText5=await errorMsg.textContent();
    await expect (errorMsg).toHaveText("Epic sadface: Username is required")
    await expect (errorText5).toContain("Username is required")


    

        //correct username and password
    await page.reload()
    await username.fill("standard_user")
    await password.fill("secret_sauce")


    await username.fill("standard_user")
    await password.fill("secret_sauce")
    await page.waitForTimeout(3000)
    await loginBtn.click()

    await expect (page).toHaveURL("https://www.saucedemo.com/inventory.html")
    await expect(page).toHaveTitle("Swag Labs")
    const logo=page.locator(".app_logo")
    await expect(logo).toBeVisible()

    await page.pause()

    const productCard=page.locator(".inventory_item_name")
    await productCard.first().waitFor({state:"visible"})//explicit wait
    //product count
    const productCount=await productCard.count() //count
    console.log(productCount)

    //SORT OPTION FROM DROPDOWN
   // const dropDown1=page.locator(".product_sort_container")
     

    //list down all products name
    const productList=await productCard.allTextContents()//under this inventory it lists
    console.log(productList)


    const myProduct ='Sauce Labs Backpack'


    //sort options ATO Z
    const dropdown1=page.locator('.product_sort_container')
    await dropdown1.selectOption("az")
    //list down all the products
    const productList1=await productCard.allTextContents()//under this inventory it lists
    console.log(productList)
    const sortAtoZ =[...productList1].sort()
    await expect(productList1).toEqual(sortAtoZ)

    await page.waitForTimeout(3000)


    //sort Z TO A
    await dropdown1.selectOption("za")
    const productList2=await productCard.allTextContents()//under this inventory it lists
    console.log(productList2)
    const sortZtoA =[...productList2].sort().reverse()
    await expect(productList2).toEqual(sortZtoA)

    await page.waitForTimeout(3000)







    //sort price low to high
    await dropdown1.selectOption("lohi")
    const itemPrice=page.locator(".inventory_item_price")
    const priceList1=await itemPrice.allTextContents()
    const actualPrice=priceList1.map(price=>parseFloat(price.replace('$','')))
    console.log(actualPrice)
    const sortLtoHi=actualPrice.sort((a,b)=>a-b)
    await expect(actualPrice).toEqual(sortLtoHi)

    await page.waitForTimeout(3000)


    //to get price
    //await sortByDropdown.selectOption("lohi")
    
    
    //console.log(actualPrice1)
    

    //high to low
    await dropdown1.selectOption("hilo")
    const priceList2=await itemPrice.allTextContents()
    const actualPrice2=priceList2.map(price=>parseFloat(price.replace('$','')))
    console.log(actualPrice2)
    const sortHitoL=actualPrice2.sort((a,b)=>b-a)
    await expect(actualPrice2).toEqual(sortHitoL)


    const myproduct = "Test.allTheThings() T-Shirt (Red)"




    for(let i=0;i<productCount;i++){

        const currentProduct=await productCard.nth(i).textContent()
        if(myproduct==currentProduct){
            console.log(currentProduct)
            const addToCart=page.getByRole('button',{name:'Add to cart'})
            await addToCart.nth(i).click()
            break;
        }    
    }

    
    //single product added to class
    const cartIcon=page.locator(".shopping_cart_link")
    await cartIcon.click()
    await expect(page).toHaveURL("https://www.saucedemo.com/cart.html")

    const addToCartProduct = await page.locator(".inventory_item_name").textContent()
    await expect(addToCartProduct).toEqual(myproduct)
    console.log("Both Products are same")

     await page.waitForTimeout(3000)

    //sidemenu
const menuBar =page.locator("#react-burger-menu-btn")
await menuBar.click()

    

    //checkout
    const checkOutButton =page.locator("#checkout")
    await checkOutButton.click()
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html')
      
    //check out information screen
    const firstName=page.locator('#first-name')
    await firstName.fill("anila")
    const lastName=page.locator('#last-name')
    await lastName.fill("rani")
    const postalCode=page.locator("#postal-code")
    await postalCode.fill('695002')

    await page.waitForTimeout(3000)



    //continue to checkout
    const continueButton=page.locator("#continue")
    await continueButton.click()
    await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-two.html")
    
await page.waitForTimeout(3000)


//contin to finish
const finishButton=page.locator('#finish')
await finishButton.click()
await expect(page).toHaveURL("https://www.saucedemo.com/checkout-complete.html")
const thankyouMessage=await page.locator(".complete-header").textContent()
await expect(thankyouMessage).toContain("Thank you")
console.log(thankyouMessage)


await page.waitForTimeout(3000)

//const confirmMsg=page.locator(".complete-header")
//await expect(confirmMsg).toHaveText("Thank You for your Order")
//const confirmMsgText=await confirmMsg.textContent()
//await expect(confirmMsgText).toContain("Thank You")


//check out
const backHomeButton=page.locator("#back-to-products")
await backHomeButton.click()


//sidemenu
//const menuBar =page.locator("#react-burger-menu-btn")
//await menuBar.click()




//logout
    const burgerMenu=page.locator('#react-burger-menu-btn')
    await burgerMenu.click()
    const logoutLink = page.locator('#logout_sidebar_link')
    await logoutLink.click()
    await expect(page).toHaveURL("https://www.saucedemo.com")
    console.log("logout successfully")

    await page.waitForTimeout(3000)




   
    
    
})
