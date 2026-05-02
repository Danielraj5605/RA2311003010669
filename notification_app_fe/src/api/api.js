const API = "http://localhost:3001/api";
export const registerUser = (data) => fetch(`${API}/auth/register`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }).then(r => r.json());
export const getNotifications = () => fetch(`${API}/notifications`).then(r => r.json());
export const createNotification = (data) => fetch(`${API}/notifications`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }).then(r => r.json());
export const deleteNotification = (id) => fetch(`${API}/notifications/${id}`, { method: "DELETE" }).then(r => r.json());