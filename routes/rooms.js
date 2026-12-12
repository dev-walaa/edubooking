import { Router } from "express";
import * as room from "../controllers/roomController.js";
import { checkAdmin } from "../middleware/auth.js";

const router = Router();

router.get("/", room.index);
router.get("/new", checkAdmin, room.newForm);
router.post("/", checkAdmin, room.create);
router.get("/:id", room.show);
router.get("/:id/edit", checkAdmin, room.editForm);
router.post("/:id/update", checkAdmin, room.update);
router.post("/:id/delete", checkAdmin, room.destroy);

export default router;