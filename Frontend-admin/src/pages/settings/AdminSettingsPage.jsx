import { useNavigate } from 'react-router-dom';
import { ThemeToggle } from '../../../../packages/theme/src/index.js';
import AdminShell from '../../components/layout/AdminShell.jsx';
import useAdminAuthStore from '../../store/adminAuthStore.js';

export default function AdminSettingsPage() {
  const { user, logout } = useAdminAuthStore();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/admin/login');
  }

  return (
    <AdminShell>
      <h1 className="font-display font-bold text-3xl text-on-surface mb-6">Admin Settings</h1>
      <div className="max-w-xl space-y-6">
        <div className="bg-surface border border-outline rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display font-semibold text-base text-on-surface">Appearance</h2>
            <p className="text-xs text-on-surface-secondary">
              Switch between Light, Dark, and System theme modes.
            </p>
          </div>
          <ThemeToggle />
        </div>

        <div className="bg-surface border border-outline rounded-xl p-6 space-y-4">
          <div>
            <span className="text-xs text-on-surface-secondary block">Signed in as</span>
            <span className="font-body font-medium text-on-surface">{user?.name || 'Admin'}</span>
            <span className="text-sm text-on-surface-secondary block">{user?.email}</span>
          </div>
          <div className="pt-4 border-t border-outline">
            <button
              onClick={handleLogout}
              className="bg-error hover:opacity-90 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-opacity"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
