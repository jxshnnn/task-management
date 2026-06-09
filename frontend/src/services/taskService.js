import axiosInstance from '../api/axios.js';

export const fetchTasks = async ({ status, search, page, limit } = {}) => {
  const params = {};
  if (status && status !== 'all') params.status = status;
  if (search) params.search = search;
  if (page) params.page = page;
  if (limit) params.limit = limit;

  const { data } = await axiosInstance.get('/api/tasks', { params });
  return data;
};

export const fetchTaskById = async (id) => {
  const { data } = await axiosInstance.get(`/api/tasks/${id}`);
  return data;
};

export const createTask = async (taskData) => {
  const { data } = await axiosInstance.post('/api/tasks', taskData);
  return data;
};

export const updateTask = async (id, taskData) => {
  const { data } = await axiosInstance.put(`/api/tasks/${id}`, taskData);
  return data;
};

export const deleteTask = async (id) => {
  const { data } = await axiosInstance.delete(`/api/tasks/${id}`);
  return data;
};

export const toggleTaskStatus = async (id) => {
  const { data } = await axiosInstance.patch(`/api/tasks/${id}/status`);
  return data;
};
