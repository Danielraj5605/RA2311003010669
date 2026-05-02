import { Log } from "../../../logging_middleware/index.js";

const WEIGHT_MAP = { Placement: 3, Result: 2, Event: 1 };
const EXTERNAL_API = "http://20.207.122.201/evaluation-service/notifications";

const handleResponse = (res, data, status = 200) => res.status(status).json(data);
const handleError = (res, err, msg) => { Log("backend", "error", "controller", err.message); res.status(500).json({ error: msg }); };

const MOCK_NOTIFICATIONS = [
  { ID: "1", Type: "Event", Message: "farewell party", Timestamp: "2026-05-01 10:00:00", seen: false },
  { ID: "2", Type: "Result", Message: "mid-sem results", Timestamp: "2026-05-01 09:00:00", seen: false },
  { ID: "3", Type: "Placement", Message: "CSX Corporation hiring", Timestamp: "2026-04-30 15:00:00", seen: false },
  { ID: "4", Type: "Placement", Message: "Google hiring", Timestamp: "2026-04-29 12:00:00", seen: false },
  { ID: "5", Type: "Event", Message: "tech fest", Timestamp: "2026-04-28 14:00:00", seen: true },
  { ID: "6", Type: "Result", Message: "lab exam results", Timestamp: "2026-04-27 11:00:00", seen: false },
  { ID: "7", Type: "Placement", Message: "Microsoft hiring", Timestamp: "2026-04-26 09:00:00", seen: false },
  { ID: "8", Type: "Event", Message: "cultural fest", Timestamp: "2026-04-25 16:00:00", seen: false },
  { ID: "9", Type: "Result", Message: "quiz results", Timestamp: "2026-04-24 10:00:00", seen: true },
  { ID: "10", Type: "Placement", Message: "Amazon hiring", Timestamp: "2026-04-23 08:00:00", seen: false },
];

async function fetchNotifications() {
  try {
    const response = await fetch(EXTERNAL_API, {
      headers: { "Authorization": "Bearer " + (process.env.ACCESS_TOKEN || "") }
    });
    if (response.ok) {
      const data = await response.json();
      return data.notifications || [];
    }
  } catch (e) {
    Log("backend", "warn", "controller", "External API unavailable, using mock data");
  }
  return MOCK_NOTIFICATIONS;
}

export const getAll = async (req, res) => {
  try {
    const { limit, page, notification_type } = req.query;
    let notifications = await fetchNotifications();

    if (notification_type) {
      notifications = notifications.filter(n => n.Type === notification_type);
    }

    notifications = notifications.sort((a, b) => new Date(b.Timestamp) - new Date(a.Timestamp));

    const pageNum = parseInt(page) || 1;
    const limitNum = parseInt(limit) || 10;
    const start = (pageNum - 1) * limitNum;
    const paginated = notifications.slice(start, start + limitNum);

    Log("backend", "info", "controller", `Fetched ${notifications.length} notifications`);
    handleResponse(res, { notifications: paginated, total: notifications.length, page: pageNum, limit: limitNum });
  } catch (e) { handleError(res, e, "Failed to fetch notifications"); }
};

export const getPriority = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    let notifications = await fetchNotifications();

    const prioritized = notifications
      .filter(n => !n.seen)
      .sort((a, b) => {
        const weightDiff = WEIGHT_MAP[b.Type] - WEIGHT_MAP[a.Type];
        if (weightDiff !== 0) return weightDiff;
        return new Date(b.Timestamp) - new Date(a.Timestamp);
      })
      .slice(0, limit);

    Log("backend", "info", "controller", `Priority inbox: ${prioritized.length} notifications`);
    handleResponse(res, { notifications: prioritized, count: prioritized.length, limit });
  } catch (e) { handleError(res, e, "Failed to get priority notifications"); }
};

export const getById = (req, res) => {
  handleResponse(res, { id: req.params.id, message: "Notification by ID" });
};

export const create = (req, res) => {
  const { title, message, type } = req.body;
  if (!title || !message || !type) return res.status(400).json({ error: "All fields required" });
  handleResponse(res, { id: Date.now(), title, message, type, status: "pending", createdAt: new Date().toISOString() }, 201);
};

export const update = (req, res) => {
  handleResponse(res, { id: req.params.id, ...req.body, message: "Updated" });
};

export const deleteNotification = (req, res) => {
  handleResponse(res, { message: "Deleted" });
};