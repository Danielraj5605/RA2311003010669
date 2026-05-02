import { Log } from "../../../logging_middleware/index.js";

const WEIGHT_MAP = { Placement: 3, Result: 2, Event: 1 };
const EXTERNAL_API = "http://20.207.122.201/evaluation-service";

const MOCK_NOTIFICATIONS = [
  { ID: "1", Type: "Event", Message: "farewell party", Timestamp: "2026-05-02 10:00:00", seen: false },
  { ID: "2", Type: "Result", Message: "mid-sem results", Timestamp: "2026-05-02 09:00:00", seen: false },
  { ID: "3", Type: "Placement", Message: "CSX Corporation hiring", Timestamp: "2026-05-01 15:00:00", seen: false },
  { ID: "4", Type: "Placement", Message: "Google hiring", Timestamp: "2026-05-01 12:00:00", seen: false },
  { ID: "5", Type: "Event", Message: "tech fest", Timestamp: "2026-04-30 14:00:00", seen: true },
  { ID: "6", Type: "Result", Message: "lab exam results", Timestamp: "2026-04-29 11:00:00", seen: false },
  { ID: "7", Type: "Placement", Message: "Microsoft hiring", Timestamp: "2026-04-28 09:00:00", seen: false },
  { ID: "8", Type: "Event", Message: "cultural fest", Timestamp: "2026-04-27 16:00:00", seen: false },
  { ID: "9", Type: "Result", Message: "quiz results", Timestamp: "2026-04-26 10:00:00", seen: true },
  { ID: "10", Type: "Placement", Message: "Amazon hiring", Timestamp: "2026-04-25 08:00:00", seen: false },
  { ID: "11", Type: "Event", Message: "annual day", Timestamp: "2026-04-24 14:00:00", seen: false },
  { ID: "12", Type: "Result", Message: "assignment results", Timestamp: "2026-04-23 09:00:00", seen: false },
  { ID: "13", Type: "Placement", Message: "Meta hiring", Timestamp: "2026-04-22 11:00:00", seen: false },
  { ID: "14", Type: "Event", Message: "workshop on AI", Timestamp: "2026-04-21 15:00:00", seen: true },
  { ID: "15", Type: "Placement", Message: "Apple hiring", Timestamp: "2026-04-20 10:00:00", seen: false },
];

const handleResponse = (res, data, status = 200) => res.status(status).json(data);
const handleError = (res, err, msg) => { Log("backend", "error", "controller", err.message); res.status(500).json({ error: msg }); };

export const getAll = async (req, res) => {
  try {
    const { limit, page, notification_type } = req.query;
    let notifications = [...MOCK_NOTIFICATIONS];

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

    const prioritized = MOCK_NOTIFICATIONS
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

export const getById = (req, res) => handleResponse(res, { id: req.params.id });
export const create = (req, res) => {
  const { title, message, type } = req.body;
  if (!title || !message || !type) return res.status(400).json({ error: "All fields required" });
  handleResponse(res, { id: Date.now(), title, message, type, status: "pending" }, 201);
};
export const update = (req, res) => handleResponse(res, { id: req.params.id, ...req.body });
export const deleteNotification = (req, res) => handleResponse(res, { message: "Deleted" });