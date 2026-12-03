import { createContext, useContext, useEffect, useState } from 'react';
import useAuthStore from '../store/authStore.js';
import apiClient from '../services/apiClient.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const { token, setAuth, logout } = useAuthStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      delete apiClient.defaults.headers.common['Authorization'];
    }
    setLoading(false);
  }, [token]);

  if (loading) return null;
  return <AuthContext.Provider value={{ setAuth, logout }}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  return useContext(AuthContext);
}
