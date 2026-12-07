import axios from 'axios';

const API_BASE = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Token ${token}`;
  return config;
});

export const authAPI = {
  register: (data) => api.post('/auth/register/', data),
  login: (data) => api.post('/auth/login/', data),
  logout: () => api.post('/auth/logout/'),
  profile: () => api.get('/auth/profile/'),
};

export const menuAPI = {
  getAll: (category) => api.get('/menu/', { params: category ? { category } : {} }),
};

export const surveyAPI = {
  getAll: () => api.get('/survey/'),
  submit: (data) => api.post('/survey/', data),
};

export const clubAPI = {
  get: () => api.get('/club/'),
};

export const reservationAPI = {
  create: (data) => api.post('/reservation/', data),
  getMyReservations: () => api.get('/reservation/'),
};

export default api;
