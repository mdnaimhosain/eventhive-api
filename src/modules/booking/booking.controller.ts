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
    const { event_id, tickets_booked } = req.body;

    if (!Number.isInteger(event_id) || event_id <= 0) {
      throw new appError("Invalid Event ID", 400);
    }

    if (!Number.isInteger(tickets_booked) || tickets_booked < 1) {
      throw new appError("Must be at least 1", 400);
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

    if (!Number.isInteger(id) || id <= 0) {
      throw new appError("Invalid Booking ID", 400);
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
