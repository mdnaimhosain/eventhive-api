import { Router } from "express";
import authMiddleware from "../../middleware/auth.middleware";
import { cancellBookingController, createBookingController, getBookingsController } from "./booking.controller";

const router = Router()

router.post("/",authMiddleware,createBookingController);
router.get("/",authMiddleware,getBookingsController);
router.patch("/:id/cancel",authMiddleware,cancellBookingController);
export default router;