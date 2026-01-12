import axiosInstance from "./axiosInstance";

export const getAllTechnicians = () =>
  axiosInstance.get("/api/users/role/TECHNICIAN");
