import { Router } from "express";
import * as instructor from "../controllers/instructorController.js";

const router = Router();

router.get("/", instructor.dashboard);

export default router;