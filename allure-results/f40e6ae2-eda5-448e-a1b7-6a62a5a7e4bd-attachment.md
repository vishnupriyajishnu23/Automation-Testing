# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: APITesting\postCall.spec.js >> Delete Booking
- Location: tests\APITesting\postCall.spec.js:63:6

# Error details

```
ReferenceError: response is not defined
```

# Test source

```ts
  1  | export async function getToken(request) {
  2  |     const authdata={
  3  |     "username" : "admin",
  4  |     "password" : "password123"
  5  | }
  6  | 
  7  |    const postresponse = await request.post("https://restful-booker.herokuapp.com/auth",
  8  |     {
  9  |         headers:{"Content-Type": "application/json"},
  10 |         data:authdata
  11 |         
  12 |     }
  13 |    )
> 14 |    const responseJSON=await response.json()
     |                       ^ ReferenceError: response is not defined
  15 |    return responseJSON.token
  16 | 
  17 | }
```