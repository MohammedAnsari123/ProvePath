import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminLogin, adminRegister } from '../../services/admin.service.js';
import useAdminAuthStore from '../../store/adminAuthStore.js';
import apiClient, { getApiErrorMessage } from '../../services/apiClient.js';

export default function AdminLoginPage() {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { setAuth } = useAdminAuthStore();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res =
        mode === 'register'
          ? await adminRegister({ name: form.name, email: form.email, password: form.password })
          : await adminLogin({ email: form.email, password: form.password });
      const { token, user } = res.data;
      if (user.role !== 'admin' && user.role !== 'super_admin') {
        setError('Admin access required.');
        setLoading(false);
        return;
      }
      apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      setAuth(user, token);
      navigate('/admin/dashboard');
    } catch (err) {
      setError(getApiErrorMessage(err, mode === 'register' ? 'Registration failed.' : 'Login failed.'));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-surface border border-outline rounded-2xl p-8">
        <div className="text-center mb-8">
          <div className="font-grotesk font-bold text-2xl text-on-surface">
            Prove<span className="text-primary">Path</span> Admin
          </div>
          <p className="text-on-surface-secondary text-sm mt-2">
            {mode === 'login' ? 'Sign in to the admin console' : 'Create an admin account'}
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label className="text-sm text-on-surface-secondary block mb-1">Full Name</label>
              <input
                type="text"
                required
                minLength={2}
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                className="w-full bg-background border border-outline rounded-lg px-4 py-2.5 text-on-surface text-sm"
                placeholder="Admin Name"
              />
            </div>
          )}
          <div>
            <label className="text-sm text-on-surface-secondary block mb-1">Email</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              className="w-full bg-background border border-outline rounded-lg px-4 py-2.5 text-on-surface text-sm"
              placeholder="admin@provepath.dev"
            />
          </div>
          <div>
            <label className="text-sm text-on-surface-secondary block mb-1">Password</label>
            <input
              type="password"
              required
              minLength={mode === 'register' ? 8 : 1}
              value={form.password}
              onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
              className="w-full bg-background border border-outline rounded-lg px-4 py-2.5 text-on-surface text-sm"
              placeholder="••••••••"
            />
          </div>
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-lg px-4 py-2">
              {error}
            </div>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-on-primary font-semibold py-2.5 rounded-lg hover:bg-primary-hover transition-colors disabled:opacity-50"
          >
            {loading
              ? mode === 'register'
                ? 'Creating account...'
                : 'Signing in...'
              : mode === 'register'
                ? 'Create Admin Account'
                : 'Sign In'}
          </button>
        </form>
        <div className="text-center mt-6">
          <button
            type="button"
            onClick={() => {
              setError('');
              setMode((m) => (m === 'login' ? 'register' : 'login'));
            }}
            className="text-xs text-primary hover:underline"
          >
            {mode === 'login' ? 'Need an admin account? Register here' : 'Already have an admin account? Sign in'}
          </button>
        </div>
      </div>
    </div>
  );
}
