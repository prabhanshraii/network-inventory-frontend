import axiosInstance from "./axiosInstance";

export const loginApi = (payload) => {
  return axiosInstance.post("/api/auth/login", payload);
};

export const verifyTokenApi = () => {
  return axiosInstance.get("/api/auth/verify");
};

export const logoutApi = () => {
  return axiosInstance.post("/api/auth/logout");
};
