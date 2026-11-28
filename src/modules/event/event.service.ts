import {
  createEvents,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
} from "./event.repository";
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
const getEvent = async(search?:string)=>{
return getAllEvents(search)
}
const getEventsDetails = async(id:number)=>{
return await getEventById(id)
}

const updateEventDetails = async (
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
  return await updateEvent(
    id,
    data.title,
    data.description,
    data.category,
    data.date,
    data.location,
    data.total_seats,
    data.price
  );
};
const deleteEventsDetails = async(id:number)=>{
    return await deleteEvent(id)
}
export { createEvent,getEvent,getEventsDetails,updateEventDetails,deleteEventsDetails};
