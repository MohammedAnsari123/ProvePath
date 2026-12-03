import apiClient from './apiClient.js';

export async function getProfile() {
  const res = await apiClient.get('/users/profile');
  return res.data;
}

export async function updateProfile(data) {
  const res = await apiClient.patch('/users/profile', data);
  return res.data;
}

export async function updateOnboarding(data) {
  const res = await apiClient.put('/users/onboarding', data);
  return res.data;
}
