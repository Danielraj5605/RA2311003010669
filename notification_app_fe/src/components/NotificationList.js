import { useState, useEffect } from "react";
import { getNotifications, createNotification, deleteNotification } from "../api/api";
import { logInfo, logError } from "../utils/logUtils";

export default function NotificationList() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ userId: 1, title: "", message: "", type: "email" });

  useEffect(() => { loadNotifications(); }, []);

  const loadNotifications = async () => {
    try { const data = await getNotifications(); setNotifications(data.notifications || []); logInfo("component", "Loaded"); }
    catch (e) { logError("component", e.message); }
    finally { setLoading(false); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try { await createNotification(form); setForm({ userId: 1, title: "", message: "", type: "email" }); setShowForm(false); loadNotifications(); }
    catch (e) { logError("component", e.message); }
  };

  const handleDelete = async (id) => { try { await deleteNotification(id); loadNotifications(); } catch (e) { logError("component", e.message); } };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="notification-list">
      <div className="list-header"><h2>Notifications</h2><button onClick={() => setShowForm(!showForm)} className="btn-primary">{showForm ? "Cancel" : "Add New"}</button></div>
      {showForm && (
        <form onSubmit={handleSubmit} className="notification-form">
          <input type="text" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <textarea placeholder="Message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required />
          <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
            <option value="email">Email</option><option value="sms">SMS</option><option value="push">Push</option>
          </select>
          <button type="submit" className="btn-primary">Create</button>
        </form>
      )}
      <div className="notification-items">
        {notifications.length === 0 ? <p className="no-data">No notifications</p> : notifications.map(n => (
          <div key={n.id} className="notification-item">
            <div className="notification-content">
              <h3>{n.title}</h3><p>{n.message}</p>
              <span className={`status ${n.status}`}>{n.status}</span>
              <span className={`type ${n.type}`}>{n.type}</span>
            </div>
            <button onClick={() => handleDelete(n.id)} className="btn-delete">Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}