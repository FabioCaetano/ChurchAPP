import axios from 'axios';

const API = 'http://localhost:3001/api';

export const api = axios.create({ baseURL: API });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export async function login(email, password, tenantSlug) {
  const res = await api.post('/auth/login', { email, password, tenantSlug });
  localStorage.setItem('token', res.data.accessToken);
  return res.data;
}

export async function getPeople() {
  return api.get('/people');
}

export async function getGroups() {
  return api.get('/groups');
}

export async function getServices() {
  return api.get('/services');
}
