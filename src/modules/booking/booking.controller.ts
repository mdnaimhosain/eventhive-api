import { Request, Response, NextFunction } from "express";
import {
  createbookingDetails,
  getBookingsDetails,
  cancellBookingsDetails,
} from "./booking.service";
import appError from "../../utils/appError";

const createBookingController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { event_id, tickets_booked } = req.body || {};

    const errors: { field: string; message: string }[] = [];

    if (!Number.isInteger(event_id) || event_id <= 0) {
      errors.push({
        field: "event_id",
        message: "Invalid Event ID",
      });
    }

    if (!Number.isInteger(tickets_booked) || tickets_booked < 1) {
      errors.push({
        field: "tickets_booked",
        message: "Must be at least 1",
      });
    }

    if (errors.length > 0) {
      throw new appError("Validation Error", 400, errors);
    }

    const booking = await createbookingDetails(
      event_id,
      req.user!.id,
      tickets_booked
    );

    res.status(201).json({
      success: true,
      message: "Tickets booked successfully",
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};

const getBookingsController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const bookings = await getBookingsDetails(req.user!.id);

    res.status(200).json({
      success: true,
      message: "Bookings retrieved successfully",
      data: bookings,
    });
  } catch (error) {
    next(error);
  }
};

const cancellBookingController = async (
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
        message: "Invalid Booking ID",
      });
    }

    if (errors.length > 0) {
      throw new appError("Validation Error", 400, errors);
    }

    const booking = await cancellBookingsDetails(
      id,
      req.user!.id
    );

    res.status(200).json({
      success: true,
      message: "Booking cancelled successfully",
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};


export {
  createBookingController,
  getBookingsController,
  cancellBookingController,
};
