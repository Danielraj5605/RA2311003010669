import { useState, useEffect } from "react";
import { getNotifications, getPriorityNotifications } from "../api/api";

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [priority, setPriority] = useState([]);
  const [tab, setTab] = useState("all");
  const [filter, setFilter] = useState("");
  const [limit, setLimit] = useState(10);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [seen, setSeen] = useState(new Set());

  useEffect(() => { loadNotifications(); }, [tab, filter, page, limit]);

  const loadNotifications = async () => {
    setLoading(true);
    try {
      if (tab === "priority") {
        const data = await getPriorityNotifications(limit);
        setPriority(data.notifications || []);
      } else {
        const params = { limit, page };
        if (filter) params.notification_type = filter;
        const data = await getNotifications(params);
        setNotifications(data.notifications || []);
        setTotal(data.total || 0);
      }
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  const toggleSeen = (id) => {
    setSeen(prev => {
      const newSet = new Set(prev);
      newSet.add(id);
      return newSet;
    });
  };

  const renderNotification = (n) => (
    <div key={n.ID} className={`notif-item ${seen.has(n.ID) ? "seen" : "new"}`} onClick={() => toggleSeen(n.ID)}>
      <div className="notif-header">
        <span className={`badge type-${n.Type.toLowerCase()}`}>{n.Type}</span>
        <span className="timestamp">{n.Timestamp}</span>
      </div>
      <p className="message">{n.Message}</p>
    </div>
  );

  return (
    <div className="container">
      <h1>Campus Notifications</h1>

      <div className="tabs">
        <button className={tab === "all" ? "active" : ""} onClick={() => setTab("all")}>All</button>
        <button className={tab === "priority" ? "active" : ""} onClick={() => setTab("priority")}>Priority</button>
      </div>

      <div className="controls">
        {tab === "priority" ? (
          <select value={limit} onChange={e => setLimit(parseInt(e.target.value))}>
            <option value={10}>Top 10</option>
            <option value={15}>Top 15</option>
            <option value={20}>Top 20</option>
          </select>
        ) : (
          <>
            <select value={filter} onChange={e => { setFilter(e.target.value); setPage(1); }}>
              <option value="">All Types</option>
              <option value="Event">Event</option>
              <option value="Result">Result</option>
              <option value="Placement">Placement</option>
            </select>
            <select value={limit} onChange={e => { setLimit(parseInt(e.target.value)); setPage(1); }}>
              <option value={10}>10 per page</option>
              <option value={15}>15 per page</option>
              <option value={20}>20 per page</option>
            </select>
          </>
        )}
      </div>

      {loading ? <div className="loading">Loading...</div> : (
        <>
          <div className="notifications-list">
            {(tab === "priority" ? priority : notifications).map(renderNotification)}
          </div>

          {tab === "all" && total > limit && (
            <div className="pagination">
              <button disabled={page === 1} onClick={() => setPage(p => p - 1)}>Prev</button>
              <span>Page {page} of {Math.ceil(total / limit)}</span>
              <button disabled={page * limit >= total} onClick={() => setPage(p => p + 1)}>Next</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}