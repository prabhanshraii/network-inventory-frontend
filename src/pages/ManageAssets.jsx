import { useEffect, useState } from "react";
import {getAllAssets,updateAssetStatus,} from "../api/assetApi";



const ManageAssets = () => {
  const [assets, setAssets] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  useEffect(() => {
    loadAssets();
  }, []);

  const loadAssets = async () => {
    const res = await getAllAssets();
    setAssets(res.data);
  };

  const filteredAssets = assets.filter(a =>
    (a.serialNumber?.toLowerCase().includes(search.toLowerCase()) ||
      a.model?.toLowerCase().includes(search.toLowerCase())) &&
    (statusFilter ? a.status === statusFilter : true)
  );

  const retireAsset = async (id) => {
    await updateAssetStatus(id, { status: "RETIRED" });
    loadAssets();
  };

  return (
    <>
      <h2>📦 Asset Management</h2>

      {/* FILTERS */}
      <div style={{ marginBottom: "10px" }}>
        <input
          placeholder="Search Serial / Model"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All Status</option>
          <option>AVAILABLE</option>
          <option>ASSIGNED</option>
          <option>FAULTY</option>
          <option>RETIRED</option>
        </select>
      </div>

      {/* TABLE */}
      <table width="100%" border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Type</th>
            <th>Serial</th>
            <th>Model</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredAssets.map((a) => (
            <tr key={a.assetId}>
              <td>{a.assetType}</td>
              <td>{a.serialNumber}</td>
              <td>{a.model}</td>
              <td>{a.status}</td>
              <td>
                {a.status !== "RETIRED" && (
                  <button onClick={() => retireAsset(a.assetId)}>
                    Retire
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default ManageAssets;
