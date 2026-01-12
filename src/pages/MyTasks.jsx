import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

/* ======================================================
   MOCK DATA – 8 REALISTIC TECHNICIAN TASKS
====================================================== */

const mockTasks = [
  {
    id: 201,
    customerId: "A2.1",
    customerName: "Ramesh Kumar",
    customerAddress: "A2 Block, Whitefield, Bengaluru",
    customerPhone: "9876543210",
    status: "ASSIGNED",
    assignedOnt: "ONT-HW-2398",
    assignedRouter: "TP-Link Archer C6",
    fdh: "FDH-WF-12",
    splitter: "SP-04",
  },
  {
    id: 202,
    customerId: "B1.3",
    customerName: "Suma R",
    customerAddress: "B1 Block, Marathahalli, Bengaluru",
    customerPhone: "9123456780",
    status: "IN_PROGRESS",
    assignedOnt: "ONT-ZX-8891",
    assignedRouter: "D-Link DIR-825",
    fdh: "FDH-MH-07",
    splitter: "SP-02",
    completionPercentage: 60,
  },
  {
    id: 203,
    customerId: "C3.2",
    customerName: "Arjun Shetty",
    customerAddress: "C3 Block, Yelahanka, Bengaluru",
    customerPhone: "9988776655",
    status: "ASSIGNED",
    assignedOnt: "ONT-NK-4512",
    assignedRouter: "Netgear R6120",
    fdh: "FDH-YL-03",
    splitter: "SP-01",
  },
  {
    id: 204,
    customerId: "D4.5",
    customerName: "Priya Nair",
    customerAddress: "D4 Block, Indiranagar, Bengaluru",
    customerPhone: "9090909090",
    status: "IN_PROGRESS",
    assignedOnt: "ONT-HW-7721",
    assignedRouter: "TP-Link AX10",
    fdh: "FDH-IN-05",
    splitter: "SP-06",
    completionPercentage: 40,
  },
  {
    id: 205,
    customerId: "E1.8",
    customerName: "Mohammed Faizal",
    customerAddress: "E1 Block, KR Puram, Bengaluru",
    customerPhone: "9345678123",
    status: "ASSIGNED",
    assignedOnt: "ONT-ZX-9934",
    assignedRouter: "Tenda AC10",
    fdh: "FDH-KR-09",
    splitter: "SP-03",
  },
  {
    id: 206,
    customerId: "F2.6",
    customerName: "Ananya Gupta",
    customerAddress: "F2 Block, Hebbal, Bengaluru",
    customerPhone: "9876123450",
    status: "IN_PROGRESS",
    assignedOnt: "ONT-NK-8881",
    assignedRouter: "Asus RT-N12",
    fdh: "FDH-HB-02",
    splitter: "SP-05",
    completionPercentage: 75,
  },
  {
    id: 207,
    customerId: "G5.4",
    customerName: "Srinivas Rao",
    customerAddress: "G5 Block, Jayanagar, Bengaluru",
    customerPhone: "9812345678",
    status: "ASSIGNED",
    assignedOnt: "ONT-HW-4419",
    assignedRouter: "TP-Link WR840N",
    fdh: "FDH-JN-11",
    splitter: "SP-07",
  },
  {
    id: 208,
    customerId: "H6.9",
    customerName: "Neha Verma",
    customerAddress: "H6 Block, Banashankari, Bengaluru",
    customerPhone: "9765432109",
    status: "IN_PROGRESS",
    assignedOnt: "ONT-ZX-6700",
    assignedRouter: "Mercusys AC12",
    fdh: "FDH-BS-04",
    splitter: "SP-08",
    completionPercentage: 90,
  },
];

/* ======================================================
   COMPONENT
====================================================== */

const MyTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
  setTimeout(() => {
    const storedTasks = localStorage.getItem("TECH_TASKS");

    if (storedTasks) {
      setTasks(JSON.parse(storedTasks));
    } else {
      const filtered = mockTasks.filter(
        (t) => t.status === "ASSIGNED" || t.status === "IN_PROGRESS"
      );
      localStorage.setItem("TECH_TASKS", JSON.stringify(filtered));
      setTasks(filtered);
    }

    setLoading(false);
  }, 300);
}, []);

  useEffect(() => {
    // Simulate API delay
    setTimeout(() => {
      const filtered = mockTasks.filter(
        (t) => t.status === "ASSIGNED" || t.status === "IN_PROGRESS"
      );
      setTasks(filtered);
      setLoading(false);
    }, 600);
  }, []);

  if (loading) return <p>⏳ Loading today’s tasks...</p>;

  return (
    <>
      <h2>🧑‍🔧 My Installation Queue</h2>
      <p style={{ marginBottom: "20px", color: "#555" }}>
        Assigned and ongoing broadband installations
      </p>

      {tasks.length === 0 ? (
        <p>✅ No pending installations</p>
      ) : (
        <div style={grid}>
          {tasks.map((task) => (
            <div key={task.id} style={card}>
              <div style={cardHeader}>
                <strong>House ID:</strong> #{task.customerId}
              </div>

              <div style={cardBody}>
                <p><strong>Customer:</strong> {task.customerName}</p>
                <p><strong>Address:</strong> {task.customerAddress}</p>
                <p><strong>Phone:</strong> {task.customerPhone}</p>
                <p><strong>ONT:</strong> {task.assignedOnt}</p>
                <p><strong>Router:</strong> {task.assignedRouter}</p>
                <p><strong>Path:</strong> {task.fdh} → {task.splitter}</p>

                <p>
                  <strong>Status:</strong>{" "}
                  <span style={{ color: statusColor(task.status) }}>
                    {task.status}
                  </span>
                </p>

                {task.status === "IN_PROGRESS" && (
                  <p>
                    <strong>Progress:</strong>{" "}
                    {task.completionPercentage ?? 0}%
                  </p>
                )}
              </div>

              <div style={cardFooter}>
                <button
                  onClick={() =>
                    navigate(`/dashboard/task-execution?id=${task.id}`)
                  }
                  style={{
                    ...actionBtn,
                    backgroundColor:
                      task.status === "IN_PROGRESS" ? "#3498db" : "#2ecc71",
                  }}
                >
                  {task.status === "IN_PROGRESS"
                    ? "Continue Installation"
                    : "Start Installation"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
};

/* ======================================================
   STYLES
====================================================== */

/* ======================================================
   STYLES – MATCH DASHBOARD THEME
====================================================== */

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
  gap: "20px",
};

const card = {
  backgroundColor: "var(--bg-card)",   // ✅ same as dashboard cards
  borderRadius: "var(--radius)",
  border: "1px solid var(--border)",
  display: "flex",
  flexDirection: "column",
  color: "var(--text-primary)",
};

const cardHeader = {
  padding: "12px",
  borderBottom: "1px solid var(--border)",
  backgroundColor: "var(--bg-main)",   // ✅ blends with dashboard
  color: "var(--text-primary)",
  fontWeight: 600,
};

const cardBody = {
  padding: "12px",
  flex: 1,
  color: "var(--text-secondary)",
};

const cardFooter = {
  padding: "12px",
  borderTop: "1px solid var(--border)",
  backgroundColor: "var(--bg-main)",
  textAlign: "right",
};

const actionBtn = {
  padding: "10px 16px",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: 600,
  background: "linear-gradient(135deg, #f28c28, #ffb703)", // matches global button
  color: "#1f2428",
};


const statusColor = (status) => {
  switch (status) {
    case "ASSIGNED":
      return "#f39c12";
    case "IN_PROGRESS":
      return "#3498db";
    case "COMPLETED":
      return "#2ecc71";
    default:
      return "#555";
  }
};

export default MyTasks;
