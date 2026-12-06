import axios from 'axios';
import useAdminAuthStore from '../store/adminAuthStore.js';

const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api/v1';

export const apiClient = axios.create({
  baseURL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  const token = useAdminAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error?.config;
    const status = error?.response?.status;
    const url = original?.url || '';
    const isAuthCall =
      url.includes('/auth/admin/login') ||
      url.includes('/auth/admin/register') ||
      url.includes('/auth/refresh');

    if (status === 401 && original && !original._retry && !isAuthCall) {
      original._retry = true;
      try {
        const res = await axios.post(
          `${baseURL}/auth/refresh?scope=admin`,
          {},
          { withCredentials: true }
        );
        const newToken = res.data?.data?.token;
        const refreshedUser = res.data?.data?.user;
        const isAdminRole =
          refreshedUser?.role === 'admin' || refreshedUser?.role === 'super_admin';
        if (newToken && isAdminRole) {
          useAdminAuthStore.getState().setAuth(refreshedUser, newToken);
          original.headers.Authorization = `Bearer ${newToken}`;
          return apiClient(original);
        }
      } catch {
        useAdminAuthStore.getState().logout();
      }
      useAdminAuthStore.getState().logout();
    }
    if (status === 403 && !isAuthCall) {
      useAdminAuthStore.getState().logout();
    }
    return Promise.reject(error);
  }
);

export function getApiErrorMessage(err, fallback = 'Something went wrong. Please try again.') {
  const data = err?.response?.data;
  const fieldErrors = data?.error?.details?.fieldErrors;
  if (fieldErrors) {
    const firstKey = Object.keys(fieldErrors)[0];
    if (firstKey && fieldErrors[firstKey]?.[0]) {
      return `${firstKey}: ${fieldErrors[firstKey][0]}`;
    }
  }
  return data?.error?.message || data?.message || err?.message || fallback;
}

export default apiClient;
