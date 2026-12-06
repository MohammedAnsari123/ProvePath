import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ThemeToggle } from '../../../../packages/theme/src/index.js';
import AppShell from '../../components/layout/AppShell.jsx';
import Card from '../../components/common/Card.jsx';
import Input from '../../components/common/Input.jsx';
import Button from '../../components/common/Button.jsx';
import ErrorMessage from '../../components/common/ErrorMessage.jsx';
import useAuthStore from '../../store/authStore.js';
import { changePassword } from '../../services/auth.service.js';
import { getApiErrorMessage } from '../../services/apiClient.js';

export default function SettingsPage() {
  const { logout } = useAuthStore();
  const navigate = useNavigate();
  const [form, setForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (form.newPassword !== form.confirmPassword) {
      setError('New passwords do not match.');
      return;
    }
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      await changePassword({
        currentPassword: form.currentPassword,
        newPassword: form.newPassword,
      });
      setSuccess('Password changed successfully!');
      setForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      setError(getApiErrorMessage(err, 'Failed to change password.'));
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <AppShell>
      <div className="max-w-2xl mx-auto">
        <h1 className="font-grotesk font-bold text-3xl text-on-surface mb-8">Settings</h1>
        <Card className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-grotesk font-semibold text-lg text-on-surface">Appearance</h2>
              <p className="text-on-surface-secondary text-sm">
                Choose Light, Dark, or follow your system preference.
              </p>
            </div>
            <ThemeToggle />
          </div>
        </Card>
        <Card className="mb-6">
          <h2 className="font-grotesk font-semibold text-lg text-on-surface mb-6">
            Change Password
          </h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Current Password"
              name="currentPassword"
              type="password"
              value={form.currentPassword}
              onChange={handleChange}
              required
            />
            <Input
              label="New Password"
              name="newPassword"
              type="password"
              value={form.newPassword}
              onChange={handleChange}
              minLength={8}
              required
            />
            <Input
              label="Confirm New Password"
              name="confirmPassword"
              type="password"
              value={form.confirmPassword}
              onChange={handleChange}
              required
            />
            {error && <ErrorMessage message={error} />}
            {success && (
              <div className="bg-primary/10 border border-primary/20 rounded-lg px-4 py-3 text-primary text-sm font-inter">
                {success}
              </div>
            )}
            <Button type="submit" loading={loading}>
              Update Password
            </Button>
          </form>
        </Card>
        <Card>
          <h2 className="font-grotesk font-semibold text-lg text-on-surface mb-4">Account</h2>
          <p className="text-on-surface-secondary text-sm mb-4">Sign out from this device.</p>
          <Button variant="danger" onClick={handleLogout}>
            Sign Out
          </Button>
        </Card>
      </div>
    </AppShell>
  );
}
