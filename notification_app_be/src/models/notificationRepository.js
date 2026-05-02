import { getDatabase } from "./database.js";
import { Log } from "../../../logging_middleware/index.js";

export class NotificationRepository {
  create(notificationData) {
    const db = getDatabase();
    const data = db.getData();

    const notification = {
      id: data.notifications.length + 1,
      ...notificationData,
      status: notificationData.status || "pending",
      createdAt: new Date().toISOString(),
    };

    data.notifications.push(notification);
    db.setData(data);

    Log("backend", "info", "repository", `Notification created with ID: ${notification.id}`);
    return notification;
  }

  findById(id) {
    const db = getDatabase();
    const data = db.getData();
    return data.notifications.find((n) => n.id === id);
  }

  findByUserId(userId) {
    const db = getDatabase();
    const data = db.getData();
    return data.notifications
      .filter((n) => n.userId === userId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  findAll() {
    const db = getDatabase();
    return db.getData().notifications.sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );
  }

  update(id, updateData) {
    const db = getDatabase();
    const data = db.getData();
    const index = data.notifications.findIndex((n) => n.id === id);

    if (index === -1) {
      Log("backend", "warn", "repository", `Notification not found for update: ${id}`);
      return undefined;
    }

    data.notifications[index] = { ...data.notifications[index], ...updateData };
    db.setData(data);

    Log("backend", "info", "repository", `Notification updated: ${id}`);
    return data.notifications[index];
  }

  delete(id) {
    const db = getDatabase();
    const data = db.getData();
    const index = data.notifications.findIndex((n) => n.id === id);

    if (index === -1) {
      Log("backend", "warn", "repository", `Notification not found for deletion: ${id}`);
      return false;
    }

    data.notifications.splice(index, 1);
    db.setData(data);

    Log("backend", "info", "repository", `Notification deleted: ${id}`);
    return true;
  }
}

export default NotificationRepository;