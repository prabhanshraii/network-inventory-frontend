import axiosInstance from "./axiosInstance";

// =========================
// CUSTOMER APIs
// =========================

export const getAllCustomers = () =>
  axiosInstance.get("/api/customers");

export const getActiveCustomers = () =>
  axiosInstance.get("/api/customers/status/ACTIVE");

export const getInactiveCustomers = () =>
  axiosInstance.get("/api/customers/status/INACTIVE");

export const activateCustomer = (id) =>
  axiosInstance.put(`/api/customers/${id}/activate`);

export const deactivateCustomer = (id, reason) =>
  axiosInstance.post(`/api/customers/${id}/deactivate`, { reason });

export const createCustomer = (payload) =>
  axiosInstance.post("/api/customers", {
    name: payload.name,
    address: payload.address,
    planType: payload.planType,   // ✅ FIXED
    phoneNumber: payload.phoneNumber,
    email: payload.email,
  });

export const getCustomerById = (id) =>
  axiosInstance.get(`/api/customers/${id}`);

export const searchCustomers = (query) =>
  axiosInstance.get("/api/customers/search", {
    params: { query },
  });

  export const getCustomerStats = () =>
  axiosInstance.get("/api/customers/stats/count");
