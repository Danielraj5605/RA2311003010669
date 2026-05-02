import { NotificationRepository } from "../models/notificationRepository.js";
import { Log } from "../../../logging_middleware/index.js";

export class NotificationService {
  constructor() {
    this.notificationRepository = new NotificationRepository();
  }

  create(data) {
    Log("backend", "info", "service", `Creating notification for user: ${data.userId}`);

    const notification = this.notificationRepository.create({
      userId: data.userId,
      title: data.title,
      message: data.message,
      type: data.type,
      status: "pending",
      scheduledAt: data.scheduledAt,
    });

    Log("backend", "info", "service", `Notification created with ID: ${notification.id}`);
    return notification;
  }

  getById(id) {
    return this.notificationRepository.findById(id);
  }

  getAll() {
    Log("backend", "debug", "service", "Fetching all notifications");
    return this.notificationRepository.findAll();
  }

  getByUserId(userId) {
    Log("backend", "debug", "service", `Fetching notifications for user: ${userId}`);
    return this.notificationRepository.findByUserId(userId);
  }

  update(id, data) {
    Log("backend", "info", "service", `Updating notification: ${id}`);
    return this.notificationRepository.update(id, data);
  }

  delete(id) {
    Log("backend", "info", "service", `Deleting notification: ${id}`);
    return this.notificationRepository.delete(id);
  }

  markAsSent(id) {
    return this.update(id, { status: "sent" });
  }

  markAsFailed(id) {
    return this.update(id, { status: "failed" });
  }
}

export default NotificationService;