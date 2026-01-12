import axiosInstance from "./axiosInstance";

export const getDashboardStats = async () => {
  return axiosInstance.get("/api/dashboard/stats");
};

export const getTechnicianDashboardStats = () => {
  return axiosInstance.get("/api/customers/dashboard/stats");
};