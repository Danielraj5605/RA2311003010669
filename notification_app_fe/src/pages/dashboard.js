import { useEffect } from "react";
import { useRouter } from "next/router";
import NotificationList from "../../components/NotificationList";

export default function Dashboard() {
  const router = useRouter();
  useEffect(() => { if (!localStorage.getItem("access_token")) router.push("/"); }, [router]);
  const handleLogout = () => { localStorage.clear(); router.push("/"); };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Notification Dashboard</h1>
        <div className="user-info">
          <span>{localStorage.getItem("user_email")}</span>
          <button onClick={handleLogout} className="btn-logout">Logout</button>
        </div>
      </header>
      <main><NotificationList /></main>
    </div>
  );
}