import pool from "../../config/db";

const createEvents = async(
    title: string,
  description: string,
  category: string,
  date: string,
  location: string,
  total_seats: number,
  price: number,
  organizer_id: number
)=>{

    const result = await pool.query(`
     INSERT INTO events(
     title,description,category,date,location,total_seats,available_seats,price,organizer_id
     ) VALUES($1,$2,$3,$4,$5,$6,$6,$7,$8)  
        RETURNING *`,
    [title,description,category,date,location,total_seats,price,organizer_id]
    )
    return result.rows[0]
}

const getAllEvents = async (search?: string) => {
  const result = await pool.query(
    `SELECT * FROM events
     WHERE ($1::text IS NULL OR title ILIKE $1 OR description ILIKE $1)
     ORDER BY created_at DESC`,
    [search ? `%${search}%` : null]
  );

  return result.rows;
};

const getEventById = async (id: number) => {
  const result = await pool.query(
    `SELECT 
      events.*,
      json_build_object(
        'id', users.id,
        'name', users.name,
        'email', users.email
      ) AS organizer
     FROM events
     JOIN users ON events.organizer_id = users.id
     WHERE events.id = $1`,
    [id]
  );

  return result.rows[0];
}

const updateEvent = async (
  id: number,
  title: string | undefined,
  description: string | undefined,
  category: string | undefined,
  date: string | undefined,
  location: string | undefined,
  total_seats: number | undefined,
  price: number | undefined
) => {
  const result = await pool.query(
    `UPDATE events
     SET
       title = COALESCE($1, title),
       description = COALESCE($2, description),
       category = COALESCE($3, category),
       date = COALESCE($4, date),
       location = COALESCE($5, location),
       total_seats = COALESCE($6, total_seats),
       available_seats = CASE
         WHEN $6::integer IS NOT NULL THEN
           $6 - (
             SELECT COALESCE(SUM(tickets_booked), 0)
             FROM bookings
             WHERE event_id = $8 AND status = 'confirmed'
           )
         ELSE available_seats
       END,
       price = COALESCE($7, price),
       updated_at = CURRENT_TIMESTAMP
     WHERE id = $8
       AND (
         $6::integer IS NULL OR
         $6 >= (
           SELECT COALESCE(SUM(tickets_booked), 0)
           FROM bookings
           WHERE event_id = $8 AND status = 'confirmed'
         )
       )
     RETURNING *`,
    [title, description, category, date, location, total_seats, price, id]
  );

  return result.rows[0];
};
const deleteEvent = async (id: number) => {
  const result = await pool.query(
    `DELETE FROM events
     WHERE id = $1
     AND NOT EXISTS (
       SELECT 1 FROM bookings
       WHERE event_id = $1
       AND status = 'confirmed'
     )
     RETURNING id`,
    [id]
  );

  return result.rows[0];
};

export {createEvents,getAllEvents,getEventById,updateEvent,deleteEvent};