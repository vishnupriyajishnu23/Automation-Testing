import{expect, Locator, Page} from '@playwright/test'
export class CartPage{
    page:Page
    cartIcon:Locator
    menuBar:Locator
    addToCartProduct:Locator 


    constructor(page:Page){
        this.page=page

    this.cartIcon=page.locator(".shopping_cart_link")
    this.menuBar =page.locator("#react-burger-menu-btn")
    this.addToCartProduct = page.locator(".inventory_item_name")
    
    }

    async CartCheck(){

    this.cartIcon=this.page.locator(".shopping_cart_link")
    await this.cartIcon.click()
    await expect(this.page).toHaveURL("https://www.saucedemo.com/cart.html")

    

    }

    async MoveCart(myproduct){
    //const myproduct = "Test.allTheThings() T-Shirt (Red)"

    this.addToCartProduct = await this.page.locator(".inventory_item_name").textContent()
    await expect(this.addToCartProduct).toEqual(myproduct)
    console.log("Both Products are same")

    this.menuBar =this.page.locator("#react-burger-menu-btn")
    await this.menuBar.click()



    }
}