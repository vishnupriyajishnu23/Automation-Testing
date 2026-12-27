# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: APITesting\postCall.spec.js >> Put Update Booking
- Location: tests\APITesting\postCall.spec.js:25:5

# Error details

```
SyntaxError: Unexpected token 'M', "Method Not Allowed" is not valid JSON
```

# Test source

```ts
  1  | import {test,expect} from "@playwright/test";
  2  | import {getToken} from "../../Utiles/AuthHelper.js";
  3  | 
  4  | 
  5  | test('Post data',async({request})=>{
  6  |     const authdata={
  7  |     "username" : "admin",
  8  |     "password" : "password123"
  9  | }
  10 | 
  11 |    const postresponse = await request.post("https://restful-booker.herokuapp.com/auth",
  12 |     {
  13 |         headers:{"Content-Type": "application/json"},
  14 |         data:authdata
  15 |         
  16 |     }
  17 |    )
  18 |    const responseJSON=await postresponse.json()
  19 |    console.log(responseJSON)
  20 | 
  21 |    expect(responseJSON.token).not.toBeNull()
  22 |    
  23 | })
  24 | 
  25 | test('Put Update Booking',async({request})=>{
  26 |     const authdata={
  27 |         "firstname" : "James",
  28 |     "lastname" : "Brown",
  29 |     "totalprice" : 111,
  30 |     "depositpaid" : true,
  31 |     "bookingdates" : {
  32 |         "checkin" : "2018-01-01",
  33 |         "checkout" : "2019-01-01"
  34 |     },
  35 |     "additionalneeds" : "Breakfast"
  36 |     }
  37 | 
  38 |     const token=await getToken(request)
  39 |     const putresponse=await request.put("https://restful-booker.herokuapp.com/booking/3064", {
  40 |         headers: {"Content-Type": "application/json",
  41 |         "Accept": "application/json",
  42 |         "Cookie": `token=${token}`
  43 |         },
  44 |         data: authdata
  45 |     })
  46 | 
> 47 |     const responseJSON= await putresponse.json()
     |                         ^ SyntaxError: Unexpected token 'M', "Method Not Allowed" is not valid JSON
  48 |     console.log(responseJSON)
  49 | })
  50 | 
  51 | 
  52 | test('Patch Partial Update',async({request})=>{
  53 |     const authdata={
  54 |     "firstname" : "James",
  55 |     "lastname" : "Brown"
  56 | }
  57 |     const token=await getToken(request)
  58 |      const patchresponse=await request.patch("https://restful-booker.herokuapp.com/booking/3064", {
  59 |         headers: {"Content-Type": "application/json",
  60 |         "Accept": "application/json",
  61 |         "Cookie": `token=${token}`
  62 |         },
  63 |         data: authdata
  64 |     })
  65 |     const responseJSON= await patchresponse.json()
  66 |     console.log(responseJSON)
  67 | 
  68 | })
  69 | 
  70 | test('Delete Booking',async({request})=>{
  71 |     const token=await getToken(request)
  72 |     const response=await request.delete("https://restful-booker.herokuapp.com/booking/3064", {
  73 |         headers: {"Content-Type": "application/json",
  74 |         
  75 |         "Cookie": `token=${token}`
  76 |         }
  77 | 
  78 | })
  79 | console.log("Delete Status is" + response.status())
  80 | })
```