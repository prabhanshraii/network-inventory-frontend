import { useState } from "react";

const auditData = [
  {
    id: 1,
    user: "Rajesh",
    activity: "Asset Assignment",
    message: "ONT SN1234 assigned to customer B1.2",
    entities: ["ONT SN1234", "Customer B1.2"],
    timestamp: "2026-01-10 10:15:22",
  },
  {
    id: 2,
    user: "Ramesh",
    activity: "Asset Update",
    message: "Router R1-WN1200 marked as defective",
    entities: ["Router R1-WN1200"],
    timestamp: "2026-01-09 16:40:10",
  },
  {
    id: 3,
    user: "Anita",
    activity: "Customer Deactivation",
    message: "Customer C3.4 deactivated",
    entities: ["Customer C3.4"],
    timestamp: "2026-01-09 12:05:44",
  },
  {
    id: 4,
    user: "Rohit",
    activity: "Asset Assignment",
    message: "Router RX-900 assigned to customer A2.1",
    entities: ["Router RX-900", "Customer A2.1"],
    timestamp: "2026-01-08 14:21:30",
  },
  {
    id: 5,
    user: "Suresh",
    activity: "Inventory Add",
    message: "New ONT SN5678 added to inventory",
    entities: ["ONT SN5678"],
    timestamp: "2026-01-07 09:12:55",
  },
  {
    id: 6,
    user: "Kapil",
    activity: "Asset Assignment",
    message: "ONT SN8899 assigned to customer D4.2",
    entities: ["ONT SN8899", "Customer D4.2"],
    timestamp: "2026-01-06 11:45:02",
  },
  {
    id: 7,
    user: "Nikhil",
    activity: "Task Completion",
    message: "Installation completed for customer A1.1",
    entities: ["Customer A1.1"],
    timestamp: "2026-01-06 17:50:19",
  },
  {
    id: 8,
    user: "Yogi",
    activity: "Asset Assignment",
    message: "Router AX-1800 assigned to customer B2.3",
    entities: ["Router AX-1800", "Customer B2.3"],
    timestamp: "2026-01-05 13:09:41",
  },
  {
    id: 9,
    user: "Roshan",
    activity: "Inventory Update",
    message: "ONT SN3333 moved to warehouse BLR",
    entities: ["ONT SN3333"],
    timestamp: "2026-01-04 10:33:10",
  },
  {
    id: 10,
    user: "Rahul Gandhi",
    activity: "Asset Assignment",
    message: "ONT SN2222 assigned to customer C1.5",
    entities: ["ONT SN2222", "Customer C1.5"],
    timestamp: "2026-01-03 15:58:27",
  },
];

const AuditLogs = () => {
  const [selectedLog, setSelectedLog] = useState(null);
  const [userSearch, setUserSearch] = useState("");
  const [activitySearch, setActivitySearch] = useState("");

  /* ============================================================
     SEARCH-BASED FILTERING (CASE INSENSITIVE)
  ============================================================ */
  const filteredLogs = auditData.filter((log) => {
    const userMatch = log.user
      .toLowerCase()
      .includes(userSearch.toLowerCase());

    const activityMatch = log.activity
      .toLowerCase()
      .includes(activitySearch.toLowerCase());

    return userMatch && activityMatch;
  });

  /* ============================================================
     CSV DOWNLOAD
  ============================================================ */
  const downloadCSV = () => {
    const headers = ["User", "Activity", "Message", "Timestamp"];
    const rows = filteredLogs.map((log) => [
      log.user,
      log.activity,
      log.message,
      log.timestamp,
    ]);

    const csvContent =
      [headers, ...rows].map((row) => row.join(",")).join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "audit_logs_report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div style={styles.page}>
      <h1>Audit Logs</h1>

      {/* ================= SEARCH FILTERS ================= */}
      <div style={styles.filters}>
        <input
          type="text"
          placeholder="Search by User (e.g. Rajesh)"
          value={userSearch}
          onChange={(e) => setUserSearch(e.target.value)}
          style={styles.input}
        />

        <input
          type="text"
          placeholder="Search by Activity (e.g. Asset Assignment)"
          value={activitySearch}
          onChange={(e) => setActivitySearch(e.target.value)}
          style={styles.input}
        />

        <span>📅 Last 7 Days</span>

        <button onClick={downloadCSV}>Download CSV</button>
      </div>

      {/* ================= LOG TABLE ================= */}
      <table style={styles.table}>
        <thead>
          <tr>
            <th>User</th>
            <th>Activity</th>
            <th>Summary</th>
            <th>Timestamp</th>
          </tr>
        </thead>
        <tbody>
          {filteredLogs.map((log) => (
            <tr key={log.id} onClick={() => setSelectedLog(log)}>
              <td>{log.user}</td>
              <td>{log.activity}</td>
              <td>{log.message}</td>
              <td>{log.timestamp}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ================= DETAILS PANEL ================= */}
      {selectedLog && (
        <div style={styles.details}>
          <h3>Audit Log Details</h3>
          <p><b>User:</b> {selectedLog.user}</p>
          <p><b>Activity:</b> {selectedLog.activity}</p>
          <p><b>Message:</b> {selectedLog.message}</p>
          <p><b>Timestamp:</b> {selectedLog.timestamp}</p>
          <p><b>Affected Entities:</b></p>
          <ul>
            {selectedLog.entities.map((e, i) => (
              <li key={i}>{e}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

/* ============================================================
   STYLES
============================================================ */
const styles = {
  page: {
    padding: "30px",
    background: "#0f172a",
    minHeight: "100vh",
    color: "#fff",
  },
  filters: {
    display: "flex",
    gap: "15px",
    marginBottom: "20px",
    alignItems: "center",
  },
  input: {
    padding: "8px",
    borderRadius: "4px",
    border: "1px solid #334155",
    background: "#020617",
    color: "#fff",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    background: "#020617",
  },
  details: {
    marginTop: "20px",
    padding: "15px",
    background: "#020617",
    borderRadius: "6px",
  },
};

export default AuditLogs;
