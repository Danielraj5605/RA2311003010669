const API_BASE = "http://localhost:3001/api";

export const getNotifications = (params = {}) => {
  const query = new URLSearchParams(params).toString();
  return fetch(`${API_BASE}/notifications${query ? `?${query}` : ""}`).then(r => r.json());
};

export const getPriorityNotifications = (limit = 10) => {
  return fetch(`${API_BASE}/notifications/priority?limit=${limit}`).then(r => r.json());
};

export const markAsSeen = (id) => {
  return Promise.resolve({ success: true });
};