import pool from "../../config/db";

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
      const error: any = new Error("Event not found");
      error.statusCode = 404;
      throw error;
    }
     console.log("Organizer ID:", event.organizer_id);
console.log("Attendee ID:", attendee_id);
    if (event.organizer_id === attendee_id) {
      const error: any = new Error("You cannot book your own event");
      error.statusCode = 403;
      throw error;
    }

    if (new Date(event.date) < new Date()) {
      const error: any = new Error("Event date has passed");
      error.statusCode = 400;
      throw error;
    }

    if (event.available_seats < tickets_booked) {
      const error: any = new Error("Not enough available seats");
      error.statusCode = 400;
      throw error;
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

export { createBooking };