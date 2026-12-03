import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore.js';

export default function useAuth({ requireAuth = true } = {}) {
  const { user, token, isAuthenticated, setAuth, logout } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (requireAuth && !isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, requireAuth, navigate]);

  return { user, token, isAuthenticated, setAuth, logout };
}
