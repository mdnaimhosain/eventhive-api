import { Router } from "express";
import authMiddleware, {
  organizerMiddleware,
} from "../../middleware/auth.middleware";

import {
  createEventsController,
  getEventsController,
  getEventDetailsController,
  updateEventController,
  deleteEventController,
} from "./event.controller";

const router = Router();

router.get("/", getEventsController);

router.get("/:id", getEventDetailsController);

router.post("/", authMiddleware, organizerMiddleware, createEventsController);

router.patch("/:id", authMiddleware, updateEventController);

router.delete("/:id", authMiddleware, deleteEventController);

export default router;