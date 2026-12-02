
import {pool} from "../../config/db";
import appError from "../../utils/appError";

const createBooking = async (
  event_id: number,
  attendee_id: number,
  tickets_booked: number
) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const eventResult = await client.query(
      `SELECT id, price, available_seats, date, organizer_id
       FROM events
       WHERE id = $1
       FOR UPDATE`,
      [event_id]
    );

    const event = eventResult.rows[0];

    if (!event) {
      throw new appError("Event not found", 404);
    }

    if (event.organizer_id === attendee_id) {
      throw new appError("You cannot book your own event", 403);
    }

    if (new Date(event.date) < new Date()) {
      throw new appError("Event date has passed", 400);
    }

    if (event.available_seats < tickets_booked) {
      throw new appError("Not enough available seats", 400);
    }

    const total_price = Number(event.price) * tickets_booked;

    const bookingResult = await client.query(
      `INSERT INTO bookings(
        event_id, attendee_id, tickets_booked, total_price
      )
      VALUES($1, $2, $3, $4)
      RETURNING *`,
      [event_id, attendee_id, tickets_booked, total_price]
    );

    await client.query(
      `UPDATE events
       SET available_seats = available_seats - $1,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $2`,
      [tickets_booked, event_id]
    );

    await client.query("COMMIT");
    return bookingResult.rows[0];
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

const getBookingsByAttendee = async (attendee_id: number) => {
  const result = await pool.query(
    `SELECT
       bookings.id,
       json_build_object(
         'id', events.id,
         'title', events.title,
         'date', events.date,
         'location', events.location
       ) AS event,
       bookings.tickets_booked,
       bookings.total_price,
       bookings.status,
       bookings.created_at
     FROM bookings
     JOIN events ON bookings.event_id = events.id
     WHERE bookings.attendee_id = $1
     ORDER BY bookings.created_at DESC`,
    [attendee_id]
  );

  return result.rows;
};

const cancelBookings = async (id: number, attendee_id: number) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const bookingResult = await client.query(
      `SELECT id, event_id, attendee_id, tickets_booked, status
       FROM bookings
       WHERE id = $1
       FOR UPDATE`,
      [id]
    );

    const booking = bookingResult.rows[0];

    if (!booking) {
      throw new appError("Booking not found", 404);
    }

    if (booking.attendee_id !== attendee_id) {
      throw new appError("Forbidden", 403);
    }

    if (booking.status === "cancelled") {
      throw new appError("Booking already cancelled", 409);
    }

    const eventResult = await client.query(
      `SELECT date FROM events WHERE id = $1`,
      [booking.event_id]
    );

    if (new Date(eventResult.rows[0].date) < new Date()) {
      throw new appError("Event date has passed", 400);
    }

    const cancelledBookingResult = await client.query(
      `UPDATE bookings
       SET status = 'cancelled',
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $1
       RETURNING id, event_id, attendee_id, tickets_booked, total_price,
                 status, created_at, updated_at`,
      [id]
    );

    await client.query(
      `UPDATE events
       SET available_seats = available_seats + $1,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $2`,
      [booking.tickets_booked, booking.event_id]
    );

    await client.query("COMMIT");

    return cancelledBookingResult.rows[0];
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

export { createBooking, getBookingsByAttendee, cancelBookings };

