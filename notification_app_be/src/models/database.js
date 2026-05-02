import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { Log } from "../../../logging_middleware/index.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, "../../notification_app.json");

class Database {
  constructor() {
    this.data = fs.existsSync(DB_PATH) ? JSON.parse(fs.readFileSync(DB_PATH, "utf-8")) : { users: [], notifications: [] };
    Log("backend", "info", "db", "Database initialized");
  }

  save() {
    fs.writeFileSync(DB_PATH, JSON.stringify(this.data, null, 2));
  }

  getUsers() { return this.data.users; }
  getNotifications() { return this.data.notifications; }

  addUser(user) {
    const newUser = { id: this.data.users.length + 1, ...user, createdAt: new Date().toISOString() };
    this.data.users.push(newUser);
    this.save();
    return newUser;
  }

  addNotification(n) {
    const notif = { id: this.data.notifications.length + 1, ...n, status: "pending", createdAt: new Date().toISOString() };
    this.data.notifications.push(notif);
    this.save();
    return notif;
  }

  updateNotification(id, data) {
    const idx = this.data.notifications.findIndex(n => n.id === id);
    if (idx > -1) { this.data.notifications[idx] = { ...this.data.notifications[idx], ...data }; this.save(); return this.data.notifications[idx]; }
    return null;
  }

  deleteNotification(id) {
    const idx = this.data.notifications.findIndex(n => n.id === id);
    if (idx > -1) { this.data.notifications.splice(idx, 1); this.save(); return true; }
    return false;
  }
}

export const db = new Database();