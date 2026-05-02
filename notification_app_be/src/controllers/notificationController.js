import { db } from "../models/database.js";
import { Log } from "../../../logging_middleware/index.js";

const handleResponse = (res, data, status = 200) => res.status(status).json(data);
const handleError = (res, err, msg) => { Log("backend", "error", "controller", err.message); res.status(500).json({ error: msg }); };

export const getAll = (req, res) => {
  try { handleResponse(res, { notifications: db.getNotifications(), count: db.getNotifications().length }); }
  catch (e) { handleError(res, e, "Failed to fetch notifications"); }
};

export const getById = (req, res) => {
  const n = db.getNotifications().find(n => n.id === parseInt(req.params.id));
  n ? handleResponse(res, n) : res.status(404).json({ error: "Not found" });
};

export const create = (req, res) => {
  try {
    const { userId, title, message, type } = req.body;
    if (!userId || !title || !message || !type) return res.status(400).json({ error: "All fields required" });
    const notif = db.addNotification({ userId, title, message, type });
    Log("backend", "info", "controller", `Notification created: ${notif.id}`);
    handleResponse(res, notif, 201);
  } catch (e) { handleError(res, e, "Failed to create notification"); }
};

export const update = (req, res) => {
  const notif = db.updateNotification(parseInt(req.params.id), req.body);
  notif ? handleResponse(res, notif) : res.status(404).json({ error: "Not found" });
};

export const delete = (req, res) => {
  db.deleteNotification(parseInt(req.params.id)) ? handleResponse(res, { message: "Deleted" }) : res.status(404).json({ error: "Not found" });
};