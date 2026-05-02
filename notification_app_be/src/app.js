import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import { Log } from "../../logging_middleware/index.js";

const app = express();
app.use(cors(), express.json());

app.use("/api/auth", authRoutes);
app.use("/api/notifications", notificationRoutes);

app.get("/health", (req, res) => res.json({ status: "ok" }));

app.listen(3001, () => Log("backend", "info", "handler", "Server running on port 3001"));