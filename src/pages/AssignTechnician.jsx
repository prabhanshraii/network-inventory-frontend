import { useEffect, useState } from "react";
import { getInactiveCustomers } from "../api/customerApi";
import { createTask } from "../api/taskApi";

const technicians = ["ravi", "rahul", "aadarsh"];

const AssignTechnician = () => {
  const [customers, setCustomers] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [selectedTech, setSelectedTech] = useState("");
  const [loading, setLoading] = useState(false);

  /* =========================
     LOAD INACTIVE CUSTOMERS
  ========================== */
  useEffect(() => {
    loadPendingCustomers();
  }, []);

  const loadPendingCustomers = async () => {
    try {
      const res = await getInactiveCustomers();
      setCustomers(res.data || []);
    } catch (err) {
      console.error("❌ Error loading pending customers", err);
      alert("Failed to load pending customers");
    }
  };

  /* =========================
     ASSIGN TECHNICIAN
  ========================== */
  const handleAssign = async () => {
    if (!selectedTech) {
      alert("Please select a technician");
      return;
    }

    try {
      setLoading(true);
      await createTask(selectedCustomer.id, selectedTech);

      alert("Technician assigned successfully");

      setCustomers(customers.filter(c => c.id !== selectedCustomer.id));
      setSelectedCustomer(null);
      setSelectedTech("");
    } catch (err) {
      console.error("❌ Assignment failed", err);
      alert("Assignment failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        padding: "20px",
        background: "var(--bg-main)",
        minHeight: "100vh",
      }}
    >
      <h2 style={{ color: "var(--text-primary)", marginBottom: "6px" }}>
        🛠 Assign Technician
      </h2>
      <p style={{ color: "var(--text-secondary)", marginBottom: "20px" }}>
        Assign technicians to inactive customers
      </p>

      <div style={{ display: "flex", gap: "20px" }}>
        {/* ================= LEFT: CUSTOMER LIST ================= */}
        <div
          style={{
            width: "35%",
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            borderRadius: "12px",
            padding: "14px",
          }}
        >
          <h3 style={{ marginBottom: "12px" }}>Pending Customers</h3>

          {customers.length === 0 && (
            <p style={{ color: "var(--text-secondary)" }}>
              No pending customers found
            </p>
          )}

          {customers.map((c) => (
            <div
              key={c.id}
              onClick={() => setSelectedCustomer(c)}
              style={{
                padding: "12px",
                marginBottom: "10px",
                cursor: "pointer",
                background:
                  selectedCustomer?.id === c.id
                    ? "rgba(242, 140, 40, 0.25)"
                    : "var(--bg-main)",
                border: "1px solid var(--border)",
                borderRadius: "10px",
                transition: "0.2s",
              }}
            >
              <p style={{ fontWeight: 600 }}>{c.name}</p>
              <p style={{ color: "var(--text-secondary)" }}>
                {c.address}
              </p>
              <p style={{ color: "var(--accent)" }}>
                Status: {c.status}
              </p>
            </div>
          ))}
        </div>

        {/* ================= RIGHT: ASSIGN PANEL ================= */}
        {selectedCustomer && (
          <div
            style={{
              width: "65%",
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: "12px",
              padding: "18px",
            }}
          >
            <h3 style={{ marginBottom: "12px" }}>Customer Details</h3>

            <p>
              <b>Name:</b> {selectedCustomer.name}
            </p>
            <p>
              <b>Address:</b> {selectedCustomer.address}
            </p>
            <p>
              <b>Status:</b>{" "}
              <span style={{ color: "var(--accent)" }}>
                {selectedCustomer.status}
              </span>
            </p>

            <hr
              style={{
                border: "none",
                borderTop: "1px solid var(--border)",
                margin: "16px 0",
              }}
            />

            <h4 style={{ marginBottom: "8px" }}>Assign Technician</h4>

            <select
              value={selectedTech}
              onChange={(e) => setSelectedTech(e.target.value)}
              style={{ marginBottom: "20px" }}
            >
              <option value="">Select Technician</option>
              {technicians.map((tech) => (
                <option key={tech} value={tech}>
                  {tech}
                </option>
              ))}
            </select>

            <br />

            <button disabled={loading} onClick={handleAssign}>
              {loading ? "Assigning..." : "Assign Technician"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AssignTechnician;
