import { Router } from "express";
import authMiddleware from "../../middleware/auth.middleware";
import { createBookingController } from "./booking.controller";

const router = Router()

router.post("/",authMiddleware,createBookingController)
export default router;