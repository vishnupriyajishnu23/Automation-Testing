# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: APITesting\postCall.spec.js >> Put Update Booking
- Location: tests\APITesting\postCall.spec.js:27:5

# Error details

```
SyntaxError: Unexpected token 'M', "Method Not Allowed" is not valid JSON
```

# Test source

```ts
  1  | import {test,expect} from "@playwright/test";
  2  | import {getToken} from "../../Utiles/AuthHelper.js";
  3  | 
  4  | let bookingID;
  5  | 
  6  | test('Post data',async({request})=>{
  7  |     const authdata={
  8  |     "username" : "admin",
  9  |     "password" : "password123"
  10 | }
  11 | 
  12 |    const postresponse = await request.post("https://restful-booker.herokuapp.com/auth",
  13 |     {
  14 |         headers:{"Content-Type": "application/json"},
  15 |         data:authdata
  16 |         
  17 |     }
  18 |    )
  19 |    const responseJSON=await postresponse.json()
  20 |    console.log(responseJSON)
  21 | 
  22 |    expect(responseJSON.token).not.toBeNull()
  23 | 
  24 |    bookingID=responseJSON.bookingid
  25 | })
  26 | 
  27 | test('Put Update Booking',async({request})=>{
  28 |     const authdata={
  29 |         "firstname" : "James",
  30 |     "lastname" : "Brown",
  31 |     "totalprice" : 111,
  32 |     "depositpaid" : true,
  33 |     "bookingdates" : {
  34 |         "checkin" : "2018-01-01",
  35 |         "checkout" : "2019-01-01"
  36 |     },
  37 |     "additionalneeds" : "Breakfast"
  38 |     }
  39 | 
  40 |     const token=await getToken(request)
  41 |     const putresponse=await request.put(`https://restful-booker.herokuapp.com/booking/${bookingID}`, {
  42 |         headers: {"Content-Type": "application/json",
  43 |         "Accept": "application/json",
  44 |         "Cookie": `token=${token}`
  45 |         },
  46 |         data: authdata
  47 |     })
  48 | 
> 49 |     const responseJSON= await putresponse.json()
     |                         ^ SyntaxError: Unexpected token 'M', "Method Not Allowed" is not valid JSON
  50 |     console.log(responseJSON)
  51 | })
  52 | 
  53 | 
  54 | test('Patch Partial Update',async({request})=>{
  55 |     const authdata={
  56 |     "firstname" : "James",
  57 |     "lastname" : "Brown"
  58 | }
  59 |     const token=await getToken(request)
  60 |      const patchresponse=await request.patch(`https://restful-booker.herokuapp.com/booking/${bookingID}`, {
  61 |         headers: {"Content-Type": "application/json",
  62 |         "Accept": "application/json",
  63 |         "Cookie": `token=${token}`
  64 |         },
  65 |         data: authdata
  66 |     })
  67 |     const responseJSON= await patchresponse.json()
  68 |     console.log(responseJSON)
  69 | 
  70 | })
  71 | 
  72 | test('Delete Booking',async({request})=>{
  73 |     const token=await getToken(request)
  74 |     const response=await request.delete(`https://restful-booker.herokuapp.com/booking/${bookingID}`, {
  75 |         headers: {"Content-Type": "application/json",
  76 |         
  77 |         "Cookie": `token=${token}`
  78 |         }
  79 | 
  80 | })
  81 | console.log("Delete Status is" + response.status())
  82 | })
```