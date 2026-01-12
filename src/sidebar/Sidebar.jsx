import { useNavigate } from "react-router-dom";
import { getRole } from "../utils/authStorage";
import "../css/Sidebar.css";

const Sidebar = () => {
  const navigate = useNavigate();
  const role = getRole();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login", { replace: true });
  };

  return (
    <aside className="sidebar">
      <h3 className="sidebar-role">{role}</h3>

      {/* COMMON */}
      <button onClick={() => navigate("/dashboard")}>
        📊 Dashboard
      </button>

      {/* TECHNICIAN */}
      {role === "TECHNICIAN" && (
        <>
          <button onClick={() => navigate("/dashboard/tasks")}>
            📋 My Tasks
          </button>
          <button onClick={() => navigate("/dashboard/task-execution")}>
            🛠 Task Execution
          </button>
        </>
      )}

{role === "NETWORK_PLANNER" && (
  <>
    <button onClick={() => navigate("/dashboard/onboarding")}>
      🧭 Customer Onboarding
    </button>
    <button onClick={() => navigate("/dashboard/assign-technician")}>
      🛠 Assign Technician
    </button>
  </>
)}
      {/* SUPPORT AGENT */}
      {role === "SUPPORT_AGENT" && (
        <>
          
          <button onClick={() => navigate("/dashboard/customers/deactivate")}>
            🚫 Deactivate Customer
          </button>
        </>
      )}

      {/* INVENTORY MANAGER */}
      {role === "INVENTORY_MANAGER" && (
        <>
          <button onClick={() => navigate("/dashboard/assets/manage")}>
            📦 Asset Management
          </button>
          <button onClick={() => navigate("/dashboard/topology")}>
            🧩 Network Topology
          </button>
        </>
      )}

      {/* ✅ MANAGER (NEW ROLE ADDED) */}
      {role === "MANAGER" && (
        <button onClick={() => navigate("/dashboard/topology")}>
          🧩 Network Topology
        </button>
      )}

      {/* ADMIN */}
      {role === "ADMIN" && (
        <>
          <button onClick={() => navigate("/dashboard/audit-logs")}>
            🧾 Audit Logs
          </button>
        </>
      )}

      <button className="logout" onClick={handleLogout}>
        🚪 Logout
      </button>
    </aside>
  );
};

export default Sidebar;
// Optional: Add a divider or separator
<hr className="sidebar-divider" />