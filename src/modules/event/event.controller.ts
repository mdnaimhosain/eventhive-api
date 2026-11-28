import { Request,Response,NextFunction } from "express";
import { createEvent } from "./event.service";


const createEventsController = async(
req:Request,
res:Response,
next:NextFunction

)=>{
try {
  const {title,description,category,date,location,total_seats,price} = req.body 
   const event = await createEvent(
      title,
      description,
      category,
      date,
      location,
      total_seats,
      price,
      req.user!.id
    );
    res.status(201).json({
   success:true,
   message:"Event created successfully",
   data:event

    })
} catch (error) {
  next(error)  
}
}
export {createEventsController};