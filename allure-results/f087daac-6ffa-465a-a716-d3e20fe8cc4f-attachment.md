# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: APITesting\postCall.spec.js >> Put Update Booking
- Location: tests\APITesting\postCall.spec.js:50:5

# Error details

```
ReferenceError: getBookingID is not defined
```

# Test source

```ts
  1   | import {test,expect} from "@playwright/test";
  2   | import {getToken} from "../../Utiles/AuthHelper.js";
  3   | 
  4   | 
  5   | test('Post data',async({request})=>{
  6   |     const authdata={
  7   |     "username" : "admin",
  8   |     "password" : "password123"
  9   | }
  10  | 
  11  |    const postresponse = await request.post("https://restful-booker.herokuapp.com/auth",
  12  |     {
  13  |         headers:{"Content-Type": "application/json"},
  14  |         data:authdata
  15  |         
  16  |     }
  17  |    )
  18  |    const responseJSON=await postresponse.json()
  19  |    console.log(responseJSON)
  20  | 
  21  |    expect(responseJSON.token).not.toBeNull()
  22  |    
  23  | })
  24  | test('Create booking',async({request})=>{
  25  |     const authdata={
  26  |     "firstname" : "Jim",
  27  |     "lastname" : "Brown",
  28  |     "totalprice" : 111,
  29  |     "depositpaid" : true,
  30  |     "bookingdates" : {
  31  |         "checkin" : "2018-01-01",
  32  |         "checkout" : "2019-01-01"
  33  |     },
  34  |     "additionalneeds" : "Breakfast"
  35  | }
  36  | 
  37  |     const token=await getToken(request)
  38  |     const bookingid=await getBookingID(request)
  39  |     const createbookingresponse=await request.post("https://restful-booker.herokuapp.com/booking", {
  40  |         headers: {"Content-Type": "application/json",
  41  |         
  42  |         },
  43  |         data: authdata
  44  |     })
  45  | 
  46  |     const responseJSON= await createbookingresponse.json()
  47  |     console.log(responseJSON)
  48  | })
  49  | 
  50  | test('Put Update Booking',async({request})=>{
  51  |     const authdata={
  52  |         "firstname" : "James",
  53  |     "lastname" : "Brown",
  54  |     "totalprice" : 111,
  55  |     "depositpaid" : true,
  56  |     "bookingdates" : {
  57  |         "checkin" : "2018-01-01",
  58  |         "checkout" : "2019-01-01"
  59  |     },
  60  |     "additionalneeds" : "Breakfast"
  61  |     }
  62  | 
  63  |     const token=await getToken(request)
> 64  |     const bookingid=await getBookingID(request)
      |                     ^ ReferenceError: getBookingID is not defined
  65  |     const putresponse=await request.put(`https://restful-booker.herokuapp.com/booking/${bookingid}`, {
  66  |         headers: {"Content-Type": "application/json",
  67  |         "Accept": "application/json",
  68  |         "Cookie": `token=${token}`
  69  |         },
  70  |         data: authdata
  71  |     })
  72  | 
  73  |     const responseJSON= await putresponse.json()
  74  |     console.log(responseJSON)
  75  | })
  76  | 
  77  | 
  78  | test('Patch Partial Update',async({request})=>{
  79  |     const authdata={
  80  |     "firstname" : "James",
  81  |     "lastname" : "Brown"
  82  | }
  83  |     const token=await getToken(request)
  84  |     const bookingid=await getBookingID(request)
  85  |      const patchresponse=await request.patch(`https://restful-booker.herokuapp.com/booking/${bookingid}`, {
  86  |         headers: {"Content-Type": "application/json",
  87  |         "Accept": "application/json",
  88  |         "Cookie": `token=${token}`
  89  |         },
  90  |         data: authdata
  91  |     })
  92  |     const responseJSON= await patchresponse.json()
  93  |     console.log(responseJSON)
  94  | 
  95  | })
  96  | 
  97  | test('Delete Booking',async({request})=>{
  98  |     const token=await getToken(request)
  99  |     const bookingid=await getBookingID(request)
  100 |     const response=await request.delete(`https://restful-booker.herokuapp.com/booking/${bookingid}`, {
  101 |         headers: {"Content-Type": "application/json",
  102 |         
  103 |         "Cookie": `token=${token}`
  104 |         }
  105 | 
  106 | })
  107 | console.log("Delete Status is" + response.status())
  108 | })
```