export async function getToken(request) {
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
   return responseJSON.token

}

export async function getBookingID(request) {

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
    const createbookingresponse=await request.post("https://restful-booker.herokuapp.com/booking", {
        headers: {"Content-Type": "application/json",
        
        },
        data: authdata
    })
    const bookingJSON=await createbookingresponse.json()
    return bookingJSON.bookingid

}
