import {pool} from "../../config/db";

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
  data: {
    title?: string;
    description?: string;
    category?: string;
    date?: string;
    location?: string;
    total_seats?: number;
    price?: number;
  }
) => {
  const fields = [
    ["title", data.title],
    ["description", data.description],
    ["category", data.category],
    ["date", data.date],
    ["location", data.location],
    ["total_seats", data.total_seats],
    ["price", data.price],
  ] as const;
  const values: (string | number)[] = [];
  const assignments: string[] = [];
  let totalSeatsParameter: number | undefined;

  for (const [column, value] of fields) {
    if (value === undefined) {
      continue;
    }

    values.push(value);
    const parameter = values.length;
    assignments.push(`${column} = $${parameter}`);

    if (column === "total_seats") {
      totalSeatsParameter = parameter;
    }
  }

  if (assignments.length === 0) {
    return undefined;
  }

  values.push(id);
  const idParameter = values.length;
  const soldTickets = `(
    SELECT COALESCE(SUM(tickets_booked), 0)
    FROM bookings
    WHERE event_id = $${idParameter} AND status = 'confirmed'
  )`;

  if (totalSeatsParameter !== undefined) {
    assignments.push(
      `available_seats = $${totalSeatsParameter} - ${soldTickets}`
    );
  }

  const seatCondition =
    totalSeatsParameter === undefined
      ? ""
      : `AND $${totalSeatsParameter} >= ${soldTickets}`;

  const result = await pool.query(
    `UPDATE events
     SET ${assignments.join(", ")},
         updated_at = CURRENT_TIMESTAMP
     WHERE id = $${idParameter}
       ${seatCondition}
     RETURNING *`,
    values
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