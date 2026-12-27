# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: APITesting\postCall.spec.js >> Patch Partial Update
- Location: tests\APITesting\postCall.spec.js:51:5

# Error details

```
SyntaxError: Unexpected token 'M', "Method Not Allowed" is not valid JSON
```

# Test source

```ts
  1  | import {test,expect} from "@playwright/test";
  2  | import {getToken} from "../../Utiles/AuthHelper.js";
  3  | 
  4  | test('Post data',async({request})=>{
  5  |     const authdata={
  6  |     "username" : "admin",
  7  |     "password" : "password123"
  8  | }
  9  | 
  10 |    const postresponse = await request.post("https://restful-booker.herokuapp.com/auth",
  11 |     {
  12 |         headers:{"Content-Type": "application/json"},
  13 |         data:authdata
  14 |         
  15 |     }
  16 |    )
  17 |    const responseJSON=await postresponse.json()
  18 |    console.log(responseJSON)
  19 | 
  20 |    expect(responseJSON.token).not.toBeNull()
  21 |    
  22 | })
  23 | 
  24 | test('Put Update Booking',async({request})=>{
  25 |     const authdata={
  26 |         "firstname" : "James",
  27 |     "lastname" : "Brown",
  28 |     "totalprice" : 111,
  29 |     "depositpaid" : true,
  30 |     "bookingdates" : {
  31 |         "checkin" : "2018-01-01",
  32 |         "checkout" : "2019-01-01"
  33 |     },
  34 |     "additionalneeds" : "Breakfast"
  35 |     }
  36 | 
  37 |     const token=await getToken(request)
  38 |     const putresponse=await request.put("https://restful-booker.herokuapp.com/booking/210", {
  39 |         headers: {"Content-Type": "application/json",
  40 |         "Accept": "application/json",
  41 |         "Cookie": `token=${token}`
  42 |         },
  43 |         data: authdata
  44 |     })
  45 | 
  46 |     const responseJSON= await putresponse.json()
  47 |     console.log(responseJSON)
  48 | })
  49 | 
  50 | 
  51 | test('Patch Partial Update',async({request})=>{
  52 |     const authdata={
  53 |     "firstname" : "James",
  54 |     "lastname" : "Brown"
  55 | }
  56 |     const token=await getToken(request)
  57 |      const patchresponse=await request.patch("https://restful-booker.herokuapp.com/booking/210", {
  58 |         headers: {"Content-Type": "application/json",
  59 |         "Accept": "application/json",
  60 |         "Cookie": `token=${token}`
  61 |         },
  62 |         data: authdata
  63 |     })
> 64 |     const responseJSON= await patchresponse.json()
     |                         ^ SyntaxError: Unexpected token 'M', "Method Not Allowed" is not valid JSON
  65 |     console.log(responseJSON)
  66 | 
  67 | })
  68 | 
  69 | test('Delete Booking',async({request})=>{
  70 |     const token=await getToken(request)
  71 |     const response=await request.delete("https://restful-booker.herokuapp.com/booking/210", {
  72 |         headers: {"Content-Type": "application/json",
  73 |         
  74 |         "Cookie": `token=${token}`
  75 |         }
  76 | 
  77 | })
  78 | console.log("Delete Status is" + response.status())
  79 | })
```