import { useEffect } from 'react';
import { ThemeProvider } from '../../packages/theme/src/index.js';
import useAdminAuthStore from './store/adminAuthStore.js';
import apiClient from './services/apiClient.js';
import AppRoutes from './routes/AppRoutes.jsx';

export default function App() {
  const { token } = useAdminAuthStore();

  useEffect(() => {
    if (token) {
      apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      delete apiClient.defaults.headers.common['Authorization'];
    }
  }, [token]);

  return (
    <ThemeProvider>
      <AppRoutes />
    </ThemeProvider>
  );
}
