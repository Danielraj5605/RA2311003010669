import { Router } from "express";
import * as nc from "../controllers/notificationController.js";
const router = Router();
router.get("/", nc.getAll).post("/", nc.create).get("/priority", nc.getPriority).get("/:id", nc.getById).put("/:id", nc.update).delete("/:id", nc.deleteNotification);
export default router;