import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../sidebar/Sidebar";
import { getDashboardStats } from "../api/dashboardApi";
import "../css/DashboardLayout.css";
const DashboardLayout = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  const isDashboardHome = location.pathname === "/dashboard";

  useEffect(() => {
    getDashboardStats()
      .then((res) => {
        setStats(res.data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="page-message">⏳ Loading dashboard...</p>;
  if (!stats) return <p className="page-message">No dashboard data</p>;

  return (
    <div className="dashboard-container">
      <Sidebar />

      <main className="dashboard-main">
        {isDashboardHome && (
          <>
            <h2 className="dashboard-title">📊 Dashboard</h2>

            {/* TECHNICIAN DASHBOARD */}
            {stats.role === "TECHNICIAN" && (
              <div className="stats-grid">
                <StatCard title="Pending Tasks" value={stats.inactiveCustomers} />
                <StatCard title="In Progress Tasks" value={stats.inProgressTasks} />
                <StatCard title="Completed Tasks" value={stats.completedTasks} />
                <StatCard title="Total Tasks" value={stats.totalCustomers} />
              </div>
            )}

            {/* SUPPORT AGENT DASHBOARD */}
            {stats.role === "SUPPORT_AGENT" && (
              <div className="stats-grid">
                <StatCard title="Active Customers" value={stats.activeCustomers} />
                <StatCard title="Inactive Customers" value={stats.inactiveCustomers} />
                <StatCard title="Total Customers" value={stats.totalCustomers} />
              </div>
            )}

            {/* INVENTORY MANAGER DASHBOARD */}
            {stats.role === "INVENTORY_MANAGER" && (
              <div className="stats-grid">
                <StatCard title="Total Assets" value={stats.totalAssets} />
                <StatCard title="Available Assets" value={stats.availableAssets} />
                <StatCard title="Faulty Assets" value={stats.faultyAssets} />
                <StatCard title="Assigned Assets" value={stats.assignedAssets} />
              </div>
            )}

            {/* ✅ MANAGER DASHBOARD (NEW) */}
            {stats.role === "MANAGER" && (
              <div className="stats-grid">
                <StatCard title="Completed Today" value={stats.completedToday} />
                <StatCard title="Assigned Assets" value={stats.assignedAssets} />
                <StatCard title="Active Tasks" value={stats.activeTasks} />
              </div>
            )}

            {/* ADMIN DASHBOARD */}
            {stats.role === "ADMIN" && (
              <div className="stats-grid">
                <StatCard title="Pending Tasks" value={stats.pendingTasks} />
                <StatCard title="Active Customers" value={stats.activeCustomers} />
                <StatCard title="Inactive Customers" value={stats.inactiveCustomers} />
                <StatCard title="Total Assets" value={stats.totalAssets} />
                <StatCard title="Available Assets" value={stats.availableAssets} />
                <StatCard title="Faulty Assets" value={stats.faultyAssets} />
              </div>
            )}

            {/* NETWORK PLANNER */}
            {stats.role === "NETWORK_PLANNER" && (
              <div className="stats-grid">
                <StatCard title="Pending Onboarding" value={stats.pendingCustomers} />
                <StatCard title="Active Customers" value={stats.activeCustomers} />
                <StatCard title="Total Customers" value={stats.totalCustomers} />
              </div>
            )}
          </>
        )}

        {/* CHILD ROUTES */}
        <Outlet />
      </main>
    </div>
  );
};

const StatCard = ({ title, value }) => (
  <div className="stat-card">
    <h4>{title}</h4>
    <h2>{value ?? 0}</h2>
  </div>
);

export default DashboardLayout;
