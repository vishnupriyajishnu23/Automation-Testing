import {test,expect} from "@playwright/test";

test ('Get data',async({request})=>{

   const response = await request.get("https://jsonplaceholder.typicode.com/posts/1")
   //console.log(response)
   const responseJSOn=await response.json()
   //console.log(responseJSOn)

   const responseStatus=await response.status()
   console.log(responseStatus)

   const responseText=await response.statusText() 
   console.log(responseText)

   expect(responseStatus).toBe(200)
   expect(responseText).toBe("OK")

   expect(response.ok()).toBeTruthy()
   console.log(responseJSOn)
   expect(responseJSOn).toHaveProperty("userId", 1)
   expect(responseJSOn.body).toContain("quia et suscipit")

})