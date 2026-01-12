import axiosInstance from "./axiosInstance";

/* ============================================================================
   📦 GET ASSETS
============================================================================ */

/**
 * Get all assets
 * GET /api/assets
 */
export const getAllAssets = () =>
  axiosInstance.get("/api/assets");

/**
 * Get asset by ID
 * GET /api/assets/{id}
 */
export const getAssetById = (id) =>
  axiosInstance.get(`/api/assets/${id}`);

/**
 * Get asset by serial number
 * GET /api/assets/serial/{serialNumber}
 */
export const getAssetBySerial = (serialNumber) =>
  axiosInstance.get(`/api/assets/serial/${serialNumber}`);

/**
 * Get assets by type
 * GET /api/assets/type/{type}
 */
export const getAssetsByType = (type) =>
  axiosInstance.get(`/api/assets/type/${type}`);

/**
 * Get assets by status
 * GET /api/assets/status/{status}
 */
export const getAssetsByStatus = (status) =>
  axiosInstance.get(`/api/assets/status/${status}`);

/**
 * Get assets by location
 * GET /api/assets/location/{location}
 */
export const getAssetsByLocation = (location) =>
  axiosInstance.get(`/api/assets/location/${location}`);

/**
 * Get assets for a customer
 * GET /api/assets/customer/{customerId}
 */
export const getAssetsByCustomer = (customerId) =>
  axiosInstance.get(`/api/assets/customer/${customerId}`);

/**
 * Get asset history
 * GET /api/assets/{id}/history
 */
export const getAssetHistory = (assetId) =>
  axiosInstance.get(`/api/assets/${assetId}/history`);

/**
 * Get asset statistics
 * GET /api/assets/stats
 */
export const getAssetStatistics = () =>
  axiosInstance.get("/api/assets/stats");

/* ============================================================================
   ➕ CREATE ASSET
============================================================================ */

/**
 * Create a new asset
 * POST /api/assets
 */
export const createAsset = (assetDto) =>
  axiosInstance.post("/api/assets", assetDto);

/* ============================================================================
   ✏️ UPDATE ASSET
============================================================================ */

/**
 * Update asset details
 * PUT /api/assets/{id}
 */
export const updateAsset = (id, assetDto) =>
  axiosInstance.put(`/api/assets/${id}`, assetDto);

/**
 * Update asset status
 * PUT /api/assets/{id}/status
 */
export const updateAssetStatus = (id, statusDto) =>
  axiosInstance.put(`/api/assets/${id}/status`, statusDto);

/* ============================================================================
   🔄 ASSIGN / UNASSIGN
============================================================================ */

/**
 * Assign asset to customer
 * POST /api/assets/{id}/assign
 */
export const assignAsset = (assetId, customerId, notes) =>
  axiosInstance.post(
    `/api/assets/${assetId}/assign`,
    null,
    { params: { customerId, notes } }
  );

/**
 * Unassign asset from customer
 * POST /api/assets/{id}/unassign
 */
export const unassignAsset = (assetId, notes) =>
  axiosInstance.post(
    `/api/assets/${assetId}/unassign`,
    null,
    { params: { notes } }
  );

/* ============================================================================
   🗑️ DELETE ASSET (ADMIN ONLY)
============================================================================ */

/**
 * Delete asset
 * DELETE /api/assets/{id}
 */
export const deleteAsset = (assetId) =>
  axiosInstance.delete(`/api/assets/${assetId}`);

export const assignAssetsToCustomer = (customerId, payload) =>
  axiosInstance.post(
    `/api/customers/${customerId}/assign-assets`,
    payload
  );
