import { Router } from "express";
import * as nc from "../controllers/notificationController.js";
const router = Router();
router.get("/", nc.getAll).post("/", nc.create).get("/:id", nc.getById).put("/:id", nc.update).delete("/:id", nc.delete);
export default router;