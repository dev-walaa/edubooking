import { Router } from "express";
import * as admin from "../controllers/adminController.js";

const router = Router();

router.get("/", admin.dashboard);

export default router;