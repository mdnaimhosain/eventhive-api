import { Request, Response, NextFunction } from "express";
import {
  createEvent,
  deleteEventsDetails,
  getEvent,
  getEventsDetails,
  updateEventDetails,
} from "./event.service";

const createEventsController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const {
      title,
      description,
      category,
      date,
      location,
      total_seats,
      price,
    } = req.body;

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
      success: true,
      message: "Event created successfully",
      data: event,
    });
  } catch (error) {
    next(error);
  }
};

const getEventsController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const search = req.query.search as string | undefined;
    const events = await getEvent(search);

    res.status(200).json({
      success: true,
      message: "Events retrieved successfully",
      data: events,
    });
  } catch (error) {
    next(error);
  }
};

const getEventDetailsController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      const error: any = new Error("Invalid event ID");
      error.statusCode = 400;
      throw error;
    }

    const event = await getEventsDetails(id);

    if (!event) {
      const error: any = new Error("Event not found");
      error.statusCode = 404;
      throw error;
    }

    res.status(200).json({
      success: true,
      message: "Event retrieved successfully",
      data: event,
    });
  } catch (error) {
    next(error);
  }
};

const updateEventController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      const error: any = new Error("Invalid event ID");
      error.statusCode = 400;
      throw error;
    }

    const {
      title,
      description,
      category,
      date,
      location,
      total_seats,
      price,
    } = req.body;

    if (
      title === undefined &&
      description === undefined &&
      category === undefined &&
      date === undefined &&
      location === undefined &&
      total_seats === undefined &&
      price === undefined
    ) {
      const error: any = new Error("At least one field is required");
      error.statusCode = 400;
      throw error;
    }

    const existingEvent = await getEventsDetails(id);

    if (!existingEvent) {
      const error: any = new Error("Event not found");
      error.statusCode = 404;
      throw error;
    }

    if (existingEvent.organizer_id !== req.user!.id) {
      const error: any = new Error("Forbidden");
      error.statusCode = 403;
      throw error;
    }

    const event = await updateEventDetails(id, {
      title,
      description,
      category,
      date,
      location,
      total_seats,
      price,
    });

    if (!event) {
      const error: any = new Error(
        "Total seats cannot be less than confirmed bookings"
      );
      error.statusCode = 400;
      throw error;
    }

    res.status(200).json({
      success: true,
      message: "Event updated successfully",
      data: event,
    });
  } catch (error) {
    next(error);
  }
};
const deleteEventController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      const error: any = new Error("Invalid event ID");
      error.statusCode = 400;
      throw error;
    }

    const existingEvent = await getEventsDetails(id);

    if (!existingEvent) {
      const error: any = new Error("Event not found");
      error.statusCode = 404;
      throw error;
    }

    if (existingEvent.organizer_id !== req.user!.id) {
      const error: any = new Error("Forbidden");
      error.statusCode = 403;
      throw error;
    }

    const deletedEvent = await deleteEventsDetails(id);

    if (!deletedEvent) {
      const error: any = new Error(
        "Cannot delete event with confirmed bookings"
      );
      error.statusCode = 400;
      throw error;
    }

    res.status(200).json({
      success: true,
      message: "Event deleted successfully",
      data: null,
    });
  } catch (error) {
    next(error);
  }
};

export {
  createEventsController,
  getEventsController,
  getEventDetailsController,
  updateEventController,
  deleteEventController,
  
};