import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../sidebar/Sidebar";
import {
  getActiveCustomers,
  searchCustomers,
  deactivateCustomer,
} from "../api/customerApi";

const DeactivateCustomer = () => {
  const navigate = useNavigate();

  const [customers, setCustomers] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);

  const [reason, setReason] = useState("");
  const [exitNotes, setExitNotes] = useState("");

  // 🔹 Load all ACTIVE customers on page load
  useEffect(() => {
    loadActiveCustomers();
  }, []);

  const loadActiveCustomers = async () => {
    try {
      setLoading(true);
      const res = await getActiveCustomers();
      setCustomers(res.data);
    } catch (err) {
      alert("Failed to load active customers");
    } finally {
      setLoading(false);
    }
  };

  // 🔍 Search customer
  const handleSearch = async () => {
    if (!query) {
      loadActiveCustomers();
      return;
    }

    try {
      setLoading(true);
      const res = await searchCustomers(query);
      setCustomers(res.data);
    } catch (err) {
      alert("Customer not found");
    } finally {
      setLoading(false);
    }
  };

  // 🚫 Deactivate customer
  const handleDeactivate = async () => {
    if (!reason) {
      alert("Please select a reason");
      return;
    }

    try {
      await deactivateCustomer(selectedCustomer.id, {
        reason,
        exitNotes,
      });

      alert("Customer deactivated successfully");

      // Reset UI
      setSelectedCustomer(null);
      setReason("");
      setExitNotes("");
      loadActiveCustomers();
    } catch (err) {
      alert("Failed to deactivate customer");
    }
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div className="deactivate-container">
        <h2>🚫 Deactivate Customer</h2>

        {/* SEARCH */}
        <div className="search-box">
          <input
            type="text"
            placeholder="Search by Customer ID or Name"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button onClick={handleSearch}>🔍 Search</button>
          <button onClick={loadActiveCustomers}>Reset</button>
        </div>

        {loading && <p>Loading...</p>}

        {/* CUSTOMER LIST */}
        {!selectedCustomer && (
          <div className="customer-list">
            {customers.length === 0 && <p>No active customers</p>}

            {customers.map((c) => (
              <div
                key={c.id}
                className="customer-item"
                onClick={() => setSelectedCustomer(c)}
              >
                <b>{c.name}</b>
                <p>{c.address}</p>
                <span>Status: {c.status}</span>
              </div>
            ))}
          </div>
        )}

        {/* CUSTOMER DETAILS VIEW */}
        {selectedCustomer && (
          <div className="customer-card">
            <button onClick={() => setSelectedCustomer(null)}>
              ⬅ Back
            </button>

            <h3>{selectedCustomer.name}</h3>

            <p><b>Status:</b> {selectedCustomer.status}</p>
            <p><b>Plan:</b> {selectedCustomer.plan}</p>
            <p><b>Address:</b> {selectedCustomer.address}</p>

            <hr />

            <h4>🔌 Connection Details</h4>
            <p><b>FDH:</b> {selectedCustomer.fdhName || "-"}</p>
            <p><b>Splitter:</b> {selectedCustomer.splitterName || "-"}</p>
            <p><b>Port:</b> {selectedCustomer.portNumber || "-"}</p>

            <hr />

            <h4>📦 Assigned Assets</h4>
            <p><b>ONT:</b> {selectedCustomer.ontSerial || "-"}</p>
            <p><b>Router:</b> {selectedCustomer.routerSerial || "-"}</p>

            <hr />

            <h4>⚠ Deactivation</h4>

            <label>Reason</label>
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            >
              <option value="">Select reason</option>
              <option value="Customer Request">Customer Request</option>
              <option value="Non Payment">Non Payment</option>
              <option value="Relocation">Relocation</option>
              <option value="Service Termination">
                Service Termination
              </option>
            </select>

            <label>Exit Notes</label>
            <textarea
              placeholder="Enter exit notes (optional)"
              value={exitNotes}
              onChange={(e) => setExitNotes(e.target.value)}
            />

            <button className="danger" onClick={handleDeactivate}>
              🚫 Deactivate Customer
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DeactivateCustomer;
