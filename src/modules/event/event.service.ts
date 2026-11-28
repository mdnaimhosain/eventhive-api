
import { createEvents } from "./event.repository";

const createEvent = async (
  title: string,
  description: string,
  category: string,
  date: string,
  location: string,
  total_seats: number,
  price: number,
  organizer_id: number
) => {
  const event = await createEvents(
    title,
    description,
    category,
    date,
    location,
    total_seats,
    price,
    organizer_id
  );

  return event;
};

export { createEvent };
