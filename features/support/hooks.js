
import { After, AfterStep, Before, BeforeStep, Status } from "@cucumber/cucumber";
import { chromium} from "@playwright/test";
import { Pagemanager } from "../../pages/Pagemanager.js";

Before(async function(){

    console.log("before first step of each scenario")
    this.browser = await chromium.launch({headless: false});
        this.context=await this.browser.newContext();
        this.page=await this.context.newPage();
        
        this.pagemanager = new Pagemanager(this.page)
})
BeforeStep(async function(){
    console.log("Before step run before every step in a scenario")
})
AfterStep(async function({result}){
    console.log("After step run after every step in a scenario")
    if(result.status===Status.FAILED){
        await this.page.screenshot({path:'screenshot.png'})
    }
})
After(async function(){
    if(this.browser){
        await this.browser.close()
    }
    if(this.context){
        await this.context.close()
    }
    if(this.page){
        await this.page.close()
    }
})