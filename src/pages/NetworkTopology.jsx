import { useState } from "react";

/* ============================================================
   RANDOM DEMO DATA (TEMP)
============================================================ */
const demoTopology = {
  fdhName: "FDH-Alpha",
  splitters: [
    {
      name: "Splitter-A1",
      totalPorts: 16,
      usedPorts: 10,
      customers: [
        { name: "A1.1", connection: "Broadband" },
        { name: "A1.2", connection: "WiFi" },
      ],
    },
    {
      name: "Splitter-A2",
      totalPorts: 16,
      usedPorts: 6,
      customers: [
        { name: "A2.1", connection: "Wire" },
        { name: "A2.2", connection: "Broadband" },
      ],
    },
  ],
};

const NetworkTopology = () => {
  const [topology] = useState(demoTopology);

  return (
    <div style={styles.page}>
      <h1>Network Topology – Graph View</h1>

      {/* ================= FDH NODE ================= */}
      <div style={styles.fdhBox}>
        {topology.fdhName}
      </div>

      {/* ================= SPLITTER LEVEL ================= */}
      <div style={styles.splitterRow}>
        {topology.splitters.map((splitter, index) => {
          const freePorts = splitter.totalPorts - splitter.usedPorts;

          return (
            <div key={index} style={styles.splitterColumn}>
              {/* SPLITTER BOX */}
              <div style={styles.splitterBox}>
                <h4>{splitter.name}</h4>
                <p>Total Ports: {splitter.totalPorts}</p>
                <p>Used: {splitter.usedPorts}</p>
                <p>Free: {freePorts}</p>
              </div>

              {/* CUSTOMER LEVEL */}
              <div style={styles.customerRow}>
                {splitter.customers.map((cust, i) => (
                  <div key={i} style={styles.customerBox}>
                    <b>{cust.name}</b>
                    <p>{cust.connection}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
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

  fdhBox: {
    margin: "0 auto 40px",
    width: "220px",
    padding: "15px",
    textAlign: "center",
    border: "2px solid #38bdf8",
    borderRadius: "8px",
    fontWeight: "bold",
    fontSize: "18px",
  },

  splitterRow: {
    display: "flex",
    justifyContent: "center",
    gap: "80px",
  },

  splitterColumn: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },

  splitterBox: {
    width: "200px",
    padding: "15px",
    border: "2px solid #22c55e",
    borderRadius: "8px",
    marginBottom: "20px",
    background: "#020617",
    textAlign: "center",
  },

  customerRow: {
    display: "flex",
    gap: "15px",
  },

  customerBox: {
    width: "120px",
    padding: "10px",
    border: "1px solid #facc15",
    borderRadius: "6px",
    background: "#020617",
    textAlign: "center",
    fontSize: "13px",
  },
};

export default NetworkTopology;
