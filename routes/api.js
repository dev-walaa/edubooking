import { Router } from "express";
import * as api from "../controllers/apiController.js";

const router = Router();

router.get("/rooms", api.listRooms);
router.get("/rooms/:id", api.getRoom);

export default router;