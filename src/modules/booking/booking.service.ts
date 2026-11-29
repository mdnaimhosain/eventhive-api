import { createBooking } from "./booking.repository";

const createbookingDetails = async(event_id:number,attendee_id:number,tickets_booked:number)=>{


    return await createBooking(
        event_id,
        attendee_id,
        tickets_booked,
    )

};

export {createbookingDetails}