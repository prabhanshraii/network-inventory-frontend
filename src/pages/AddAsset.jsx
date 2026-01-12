import { useState } from "react";
import { createAsset } from "../api/assetApi";

const AddAsset = () => {
  const [form, setForm] = useState({
    assetType: "ONT",
    serialNumber: "",
    model: "",
  });

  const handleSubmit = async () => {
    await createAsset({
      assetType: form.assetType,
      serialNumber: form.serialNumber,
      model: form.model,
      status: "AVAILABLE",
      location: "Central Store",
    });

    alert("Asset added successfully");
    setForm({ assetType: "ONT", serialNumber: "", model: "" });
  };

  return (
    <>
      <h2>➕ Add New Asset</h2>

      {/* SINGLE ENTRY */}
      <div style={card}>
        <h4>Manual Entry</h4>

        <select
          value={form.assetType}
          onChange={(e) => setForm({ ...form, assetType: e.target.value })}
        >
          <option>ONT</option>
          <option>ROUTER</option>
          <option>SPLITTER</option>
        </select>

        <input
          placeholder="Serial Number"
          value={form.serialNumber}
          onChange={(e) => setForm({ ...form, serialNumber: e.target.value })}
        />

        <input
          placeholder="Model"
          value={form.model}
          onChange={(e) => setForm({ ...form, model: e.target.value })}
        />

        <button onClick={handleSubmit}>Save Asset</button>
      </div>

      {/* BULK UPLOAD (UI ONLY) */}
      <div style={card}>
        <h4>Bulk Upload (Coming Soon)</h4>
        <div style={dropZone}>
          Drag & Drop CSV / Excel here
          <br />
          <small>(Backend not required – UI only)</small>
        </div>
      </div>
    </>
  );
};

const card = {
  background: "#fff",
  padding: "16px",
  borderRadius: "8px",
  marginBottom: "20px",
};

const dropZone = {
  border: "2px dashed #aaa",
  padding: "30px",
  textAlign: "center",
  color: "#777",
};

export default AddAsset;
