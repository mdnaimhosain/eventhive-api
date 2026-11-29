import {
  cancelBookings,
  createBooking,
  getBookingsByAttendee,
} from "./booking.repository";

const createbookingDetails = async (
  event_id: number,
  attendee_id: number,
  tickets_booked: number
) => {
  return await createBooking(event_id, attendee_id, tickets_booked);
};

const getBookingsDetails = async (attendee_id: number) => {
  return await getBookingsByAttendee(attendee_id);
};

const cancellBookingsDetails = async (id: number, attendee_id: number) => {
  return await cancelBookings(id,attendee_id);
};

export {
  createbookingDetails,
  getBookingsDetails,
  cancellBookingsDetails,
};
