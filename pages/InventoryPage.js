import{expect} from '@playwright/test'
export class InventoryPage{

    constructor(page){
        this.page=page

    this.logo=page.locator(".app_logo")
    this.productCard=page.locator(".inventory_item_name")
    this.dropdown1=page.locator('.product_sort_container')
    this.itemPrice=page.locator(".inventory_item_price")
    this.cartLink=page.locator(".shopping_cart_link")

    }

    async inventoryPageCheck(){
        await expect (this.page).toHaveURL("https://www.saucedemo.com/inventory.html")
        console.log(await this.page.title());
        await expect(this.page).toHaveTitle("Swag Labs")
    }

    async inventoryPageCheck(){
    await expect (this.page).toHaveURL("https://www.saucedemo.com/inventory.html")
    await expect(this.page).toHaveTitle("Swag Labs")
    this.logo=this.page.locator(".app_logo")
    await expect(this.logo).toBeVisible()
    

    }

    async countProduct(){
     this.productCard=this.page.locator(".inventory_item_name")
    await this.productCard.first().waitFor({state:"visible"})//explicit wait
    //product count
    const productCount=await this.productCard.count() //count
    console.log(productCount)
    const productList=await this.productCard.allTextContents()//under this inventory it lists
    console.log(productList)

    }

    async AtoZSort(){
    this.dropdown1=this.page.locator('.product_sort_container')
    await this.dropdown1.selectOption("az")
    //list down all the products
    const productList1=await this.productCard.allTextContents()//under this inventory it lists
    console.log(this.productList)
    const sortAtoZ =[...productList1].sort()
    await expect(productList1).toEqual(sortAtoZ)

    
    }

    async ZtoASort(){
    await this.dropdown1.selectOption("za")
    const productList2=await this.productCard.allTextContents()//under this inventory it lists
    console.log(productList2)
    const sortZtoA =[...productList2].sort().reverse()
    await expect(productList2).toEqual(sortZtoA)

    }

    async LotoHiSort(){
        await this.dropdown1.selectOption("lohi")
    this.itemPrice=this.page.locator(".inventory_item_price")
    const priceList1=await this.itemPrice.allTextContents()
    const actualPrice=priceList1.map(price=>parseFloat(price.replace('$','')))
    console.log(actualPrice)
    const sortLtoHi=actualPrice.sort((a,b)=>a-b)
    await expect(actualPrice).toEqual(sortLtoHi)

    }

    async HitoLoSort(){

    await this.dropdown1.selectOption("hilo")
    const priceList2=await this.itemPrice.allTextContents()
    const actualPrice2=priceList2.map(price=>parseFloat(price.replace('$','')))
    console.log(actualPrice2)
    const sortHitoL=actualPrice2.sort((a,b)=>b-a)
    await expect(actualPrice2).toEqual(sortHitoL)

    }

    async productlisting(myproduct){
        const productCount=await this.productCard.count() //count
    console.log(productCount)
     const productList=await this.productCard.allTextContents()//under this inventory it lists
    console.log(productList)
    //const myproduct = "Test.allTheThings() T-Shirt (Red)"

    for(let i=0;i<productCount;i++){

        const currentProduct=await this.productCard.nth(i).textContent()
        if(myproduct==currentProduct){
            console.log(currentProduct)
            const addToCart=this.page.getByRole('button',{name:'Add to cart'})
            await addToCart.nth(i).click()
            break;
        }    
    }

    }
    async clickCartIcon(){
        await this.cartLink.click()
        await expect(this.page).toHaveURL("https://www.saucedemo.com/cart.html")
    }
}