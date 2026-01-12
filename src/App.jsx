import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./auth/Login";
import RequireAuth from "./auth/RequireAuth";

import DashboardLayout from "./dashboards/DashboardLayout";

// Technician pages
import MyTasks from "./pages/MyTasks";
import TaskExecution from "./pages/TaskExecution";

// Network Planner pages
import OnboardingWizard from "./pages/OnboardingWizard";
import AssignTechnician from "./pages/AssignTechnician";

// Inventory Manager pages
import AddAsset from "./pages/AddAsset";
import ManageAssets from "./pages/ManageAssets";

// Support Agent pages
import DeactivateCustomer from "./pages/DeactivateCustomer";

// Topology
import NetworkTopology from "./pages/NetworkTopology";

// ✅ Audit Logs
import AuditLogs from "./pages/AuditLogs";

function App() {
  return (
    <Routes>
      {/* ================= PUBLIC ================= */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />

      {/* ================= PROTECTED DASHBOARD ================= */}
      <Route
        path="/dashboard"
        element={
          <RequireAuth>
            <DashboardLayout />
          </RequireAuth>
        }
      >
        {/* TECHNICIAN */}
        <Route path="tasks" element={<MyTasks />} />
        <Route path="task-execution" element={<TaskExecution />} />

        {/* NETWORK PLANNER */}
        <Route path="onboarding" element={<OnboardingWizard />} />
        <Route path="assign-technician" element={<AssignTechnician />} />

        {/* INVENTORY MANAGER */}
        <Route path="assets/add" element={<AddAsset />} />
        <Route path="assets/manage" element={<ManageAssets />} />

        {/* SUPPORT AGENT */}
        <Route
          path="customers/deactivate"
          element={<DeactivateCustomer />}
        />

        {/* TOPOLOGY */}
        <Route path="topology" element={<NetworkTopology />} />

        {/* ✅ AUDIT LOGS (ADMIN / MANAGER) */}
        <Route path="audit-logs" element={<AuditLogs />} />
      </Route>

      {/* ================= FALLBACK ================= */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
