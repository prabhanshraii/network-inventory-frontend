import axiosInstance from "./axiosInstance";

export const getMyTasks = () =>
  axiosInstance.get("/api/tasks/my-tasks");

export const getMyPendingTasks = () =>
  axiosInstance.get("/api/tasks/my-tasks/pending");

export const getTaskById = (id) =>
  axiosInstance.get(`/api/tasks/${id}`);

export const startTask = (id) =>
  axiosInstance.post(`/api/tasks/${id}/start`);

export const completeTask = (id, payload) =>
  axiosInstance.post(`/api/tasks/${id}/complete`, payload);

export const createTask = (customerId, technicianId) =>
  axiosInstance.post("/api/tasks/create", null, {
    params: { customerId, technicianId },
  });

  export const getAllTasks = () =>
  axiosInstance.get("/api/tasks");
