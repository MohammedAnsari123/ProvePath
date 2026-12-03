import apiClient from './apiClient.js';

export async function register(data) {
  const res = await apiClient.post('/auth/register', data);
  return res.data;
}

export async function login(data) {
  const res = await apiClient.post('/auth/login', data);
  return res.data;
}

export async function forgotPassword(email) {
  const res = await apiClient.post('/auth/forgot-password', { email });
  return res.data;
}

export async function getMe() {
  const res = await apiClient.get('/auth/me');
  return res.data;
}

export async function changePassword(data) {
  const res = await apiClient.patch('/auth/change-password', data);
  return res.data;
}
