import {test,expect} from "@playwright/test";
import {getBookingID, getToken} from "../../Utiles/AuthHelper.js";


test('Post data',async({request})=>{
    const authdata={
    "username" : "admin",
    "password" : "password123"
}

   const postresponse = await request.post("https://restful-booker.herokuapp.com/auth",
    {
        headers:{"Content-Type": "application/json"},
        data:authdata
        
    }
   )
   const responseJSON=await postresponse.json()
   console.log(responseJSON)

   expect(responseJSON.token).not.toBeNull()
   
})
test('Create booking',async({request})=>{
    const authdata={
    "firstname" : "Jim",
    "lastname" : "Brown",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
}

    const token=await getToken(request)
    const bookingid=await getBookingID(request)
    const createbookingresponse=await request.post("https://restful-booker.herokuapp.com/booking", {
        headers: {"Content-Type": "application/json",
        
        },
        data: authdata
    })

    const responseJSON= await createbookingresponse.json()
    console.log(responseJSON)
})

test('Put Update Booking',async({request})=>{
    const authdata={
        "firstname" : "James",
    "lastname" : "Brown",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
    }

    const token=await getToken(request)
    const bookingid=await getBookingID(request)
    const putresponse=await request.put(`https://restful-booker.herokuapp.com/booking/${bookingid}`, {
        headers: {"Content-Type": "application/json",
        "Accept": "application/json",
        "Cookie": `token=${token}`
        },
        data: authdata
    })

    const responseJSON= await putresponse.json()
    console.log(responseJSON)
})


test('Patch Partial Update',async({request})=>{
    const authdata={
    "firstname" : "James",
    "lastname" : "Brown"
}
    const token=await getToken(request)
    const bookingid=await getBookingID(request)
     const patchresponse=await request.patch(`https://restful-booker.herokuapp.com/booking/${bookingid}`, {
        headers: {"Content-Type": "application/json",
        "Accept": "application/json",
        "Cookie": `token=${token}`
        },
        data: authdata
    })
    const responseJSON= await patchresponse.json()
    console.log(responseJSON)

})

test('Delete Booking',async({request})=>{
    const token=await getToken(request)
    const bookingid=await getBookingID(request)
    const response=await request.delete(`https://restful-booker.herokuapp.com/booking/${bookingid}`, {
        headers: {"Content-Type": "application/json",
        
        "Cookie": `token=${token}`
        }

})
console.log("Delete Status is" + response.status())
})