import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Input from '../../components/common/Input.jsx';
import Button from '../../components/common/Button.jsx';
import ErrorMessage from '../../components/common/ErrorMessage.jsx';
import { login } from '../../services/auth.service.js';
import useAuthStore from '../../store/authStore.js';
import apiClient, { getApiErrorMessage } from '../../services/apiClient.js';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { setAuth } = useAuthStore();
  const navigate = useNavigate();

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await login(form);
      const { token, user } = res.data;
      apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      setAuth(user, token);
      navigate('/dashboard');
    } catch (err) {
      setError(getApiErrorMessage(err, 'Login failed. Please try again.'));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="font-grotesk font-bold text-2xl text-on-surface">
            Prove<span className="text-primary">Path</span>
          </Link>
          <h1 className="font-grotesk font-bold text-3xl text-on-surface mt-6 mb-2">
            Welcome back
          </h1>
          <p className="text-on-surface-secondary text-sm">Sign in to your account</p>
        </div>

        <div className="bg-surface border border-outline rounded-2xl p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />
            <Input
              label="Password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
            />
            <div className="text-right">
              <Link
                to="/forgot-password"
                className="text-xs text-on-surface-secondary hover:text-primary transition-colors"
              >
                Forgot password?
              </Link>
            </div>
            <ErrorMessage message={error} />
            <Button type="submit" loading={loading} className="w-full">
              Sign In
            </Button>
          </form>
          <p className="text-center text-on-surface-secondary text-sm mt-6">
            No account?{' '}
            <Link to="/register" className="text-primary hover:underline">
              Register here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
