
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
    } = req.body || {};

    const errors: { field: string; message: string }[] = [];

    if (typeof title !== "string" || !title.trim()) {
      errors.push({ field: "title", message: "Title is required" });
    }

    if (typeof description !== "string" || !description.trim()) {
      errors.push({ field: "description", message: "Description is required" });
    }

    if (typeof category !== "string" || !category.trim()) {
      errors.push({ field: "category", message: "Category is required" });
    }

    if (
      typeof date !== "string" ||
      !date.trim() ||
      Number.isNaN(Date.parse(date))
    ) {
      errors.push({ field: "date", message: "Valid date is required" });
    }

    if (typeof location !== "string" || !location.trim()) {
      errors.push({ field: "location", message: "Location is required" });
    }

    if (!Number.isInteger(total_seats) || total_seats <= 0) {
      errors.push({
        field: "total_seats",
        message: "Total seats must be a positive integer",
      });
    }

    if (
      typeof price !== "number" ||
      !Number.isFinite(price) ||
      price < 0
    ) {
      errors.push({
        field: "price",
        message: "Price must be a non-negative number",
      });
    }

    if (errors.length > 0) {
      throw new appError("Validation Error", 400, errors);
    }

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

    const errors: { field: string; message: string }[] = [];

    if (!Number.isInteger(id) || id <= 0) {
      errors.push({
        field: "id",
        message: "Invalid Event ID",
      });
    }

    if (errors.length > 0) {
      throw new appError("Validation Error", 400, errors);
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

    const errors: { field: string; message: string }[] = [];

    if (!Number.isInteger(id) || id <= 0) {
      errors.push({
        field: "id",
        message: "Invalid Event ID",
      });
    }

    if (errors.length > 0) {
      throw new appError("Validation Error", 400, errors);
    }

    const existingEvent = await getEventsDetails(id);

    if (!existingEvent) {
      throw new appError("Event not found", 404);
    }

    if (existingEvent.organizer_id !== req.user!.id) {
      throw new appError("Forbidden", 403);
    }

    const {
      title,
      description,
      category,
      date,
      location,
      total_seats,
      price,
    } = req.body || {};

    if (
      title === undefined &&
      description === undefined &&
      category === undefined &&
      date === undefined &&
      location === undefined &&
      total_seats === undefined &&
      price === undefined
    ) {
      errors.push({
        field: "body",
        message: "At least one field is required",
      });
    }

    if (title !== undefined && (typeof title !== "string" || !title.trim())) {
      errors.push({ field: "title", message: "Title must not be empty" });
    }

    if (
      description !== undefined &&
      (typeof description !== "string" || !description.trim())
    ) {
      errors.push({
        field: "description",
        message: "Description must not be empty",
      });
    }

    if (
      category !== undefined &&
      (typeof category !== "string" || !category.trim())
    ) {
      errors.push({ field: "category", message: "Category must not be empty" });
    }

    if (
      date !== undefined &&
      (typeof date !== "string" ||
        !date.trim() ||
        Number.isNaN(Date.parse(date)))
    ) {
      errors.push({ field: "date", message: "Valid date is required" });
    }

    if (
      location !== undefined &&
      (typeof location !== "string" || !location.trim())
    ) {
      errors.push({ field: "location", message: "Location must not be empty" });
    }

    if (
      total_seats !== undefined &&
      (!Number.isInteger(total_seats) || total_seats <= 0)
    ) {
      errors.push({
        field: "total_seats",
        message: "Total seats must be a positive integer",
      });
    }

    if (
      price !== undefined &&
      (typeof price !== "number" || !Number.isFinite(price) || price < 0)
    ) {
      errors.push({
        field: "price",
        message: "Price must be a non-negative number",
      });
    }

    if (errors.length > 0) {
      throw new appError("Validation Error", 400, errors);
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
      throw new appError("Total seats cannot be less than confirmed bookings", 400);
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

    const errors: { field: string; message: string }[] = [];

    if (!Number.isInteger(id) || id <= 0) {
      errors.push({
        field: "id",
        message: "Invalid Event ID",
      });
    }

    if (errors.length > 0) {
      throw new appError("Validation Error", 400, errors);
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
