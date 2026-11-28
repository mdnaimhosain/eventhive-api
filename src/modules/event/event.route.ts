import { Router } from "express";
import authMiddleware from "../../middleware/auth.middleware";
import { createEventsController } from "./event.controller";

const router = Router()
router.post("/",authMiddleware,createEventsController)

export default router;