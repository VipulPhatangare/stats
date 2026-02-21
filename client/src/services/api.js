import axios from 'axios';

const API_URL = 'http://localhost:8080';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  withCredentials: true
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth APIs
export const getAuthUrl = async () => {
  const response = await api.get('/auth/google');
  return response.data.url;
};

export const getCurrentUser = async () => {
  const response = await api.get('/auth/user');
  return response.data.user;
};

export const logout = async () => {
  await api.post('/auth/logout');
  localStorage.removeItem('token');
};

// Fitness APIs
export const getSteps = async () => {
  const response = await api.get('/api/steps');
  return response.data.steps;
};

export const getHeartRate = async () => {
  const response = await api.get('/api/heartrate');
  return response.data.heartRate;
};

export const getSleep = async () => {
  const response = await api.get('/api/sleep');
  return response.data.sleep;
};

export const getCalories = async () => {
  const response = await api.get('/api/calories');
  return response.data.calories;
};

export const getAllFitnessData = async () => {
  const response = await api.get('/api/all');
  return response.data;
};

export default api;
