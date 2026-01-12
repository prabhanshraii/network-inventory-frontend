import axiosInstance from "./axiosInstance";

/**
 * GET FDH summary list (for dropdown)
 * GET /api/topology/fdh
 */
export const getFdhSummary = () =>
  axiosInstance.get("/api/topology/fdh");

/**
 * GET complete topology by FDH ID
 * GET /api/topology/fdh/{fdhId}
 */
export const getTopologyByFdh = (fdhId) =>
  axiosInstance.get(`/api/topology/fdh/${fdhId}`);

/**
 * EXPORT topology PDF
 * GET /api/topology/export/pdf/{fdhId}
 */
export const exportTopologyPdf = (fdhId) =>
  axiosInstance.get(`/api/topology/export/pdf/${fdhId}`, {
    responseType: "blob",
  });
