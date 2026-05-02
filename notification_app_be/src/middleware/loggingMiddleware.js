import { Log } from "../../../logging_middleware/index.js";
export const loggingMiddleware = (req, res, next) => {
  Log("backend", "info", "middleware", `${req.method} ${req.path}`);
  res.on("finish", () => Log("backend", res.statusCode >= 400 ? "warn" : "debug", "middleware", `${req.method} ${req.path} - ${res.statusCode}`));
  next();
};