import { Router } from "express";
import * as room from "../controllers/roomController.js";

const router = Router();

router.get("/", room.index);
router.get("/new", room.newForm);
router.post("/", room.create);
router.get("/:id", room.show);
router.get("/:id/edit", room.editForm);
router.post("/:id/update", room.update);
router.post("/:id/delete", room.destroy);

export default router;