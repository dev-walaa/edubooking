import { Router } from "express";
import * as booking from "../controllers/bookingController.js";

const router = Router();

router.get("/", booking.index);
router.post("/", booking.create);
router.post("/:id/delete", booking.destroy);

export default router;