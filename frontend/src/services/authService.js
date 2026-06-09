import axiosInstance from '../api/axios.js';

export const loginUser = async (credentials) => {
  const { data } = await axiosInstance.post('/api/auth/login', credentials);
  return data;
};

export const registerUser = async (userData) => {
  const { data } = await axiosInstance.post('/api/auth/register', userData);
  return data;
};

export const fetchProfile = async () => {
  const { data } = await axiosInstance.get('/api/auth/profile');
  return data;
};

export const logoutUser = async () => {
  const { data } = await axiosInstance.post('/api/auth/logout');
  return data;
};
