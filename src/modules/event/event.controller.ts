import { Request, Response, NextFunction } from "express";
import appError from "../../utils/appError";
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
      throw new appError("Invalid event ID", 400);
    }

    const event = await getEventsDetails(id);

    if (!event) {
      throw new appError("Event not found", 404);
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
      throw new appError("Invalid event ID", 400);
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
      throw new appError("At least one field is required", 400);
    }

    const existingEvent = await getEventsDetails(id);

    if (!existingEvent) {
      throw new appError("Event not found", 404);
    }

    if (existingEvent.organizer_id !== req.user!.id) {
      throw new appError("Forbidden", 403);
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
      throw new appError(
        "Total seats cannot be less than confirmed bookings",
        400
      );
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
      throw new appError("Invalid event Id", 400);
    }

    const existingEvent = await getEventsDetails(id);

    if (!existingEvent) {
      throw new appError("Event not found", 404);
    }

    if (existingEvent.organizer_id !== req.user!.id) {
      throw new appError("Forbidden", 403);
    }

    const deletedEvent = await deleteEventsDetails(id);

    if (!deletedEvent) {
      throw new appError(
        "Cannot delete event with confirmed bookings",
        400
      );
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