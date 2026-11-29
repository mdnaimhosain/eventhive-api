import { Request, Response, NextFunction } from "express";
import { createbookingDetails } from "./booking.service";

const createBookingController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { event_id, tickets_booked } = req.body;

    if (!Number.isInteger(event_id) || event_id <= 0) {
      const error: any = new Error("Invalid event ID");
      error.statusCode = 400;
      throw error;
    }

    if (!Number.isInteger(tickets_booked) || tickets_booked < 1) {
      const error: any = new Error("Must be at least 1");
      error.statusCode = 400;
      throw error;
    }

    const booking = await createbookingDetails(
      event_id,
      req.user!.id,
      tickets_booked
    );

    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};

export { createBookingController };