import { useNavigate } from 'react-router-dom';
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
      <h1 className="font-grotesk font-bold text-3xl text-on-surface mb-6">Admin Settings</h1>
      <div className="max-w-xl bg-surface border border-outline rounded-xl p-6 space-y-4">
        <div>
          <span className="text-xs text-on-surface-secondary block">Signed in as</span>
          <span className="font-inter font-medium text-on-surface">{user?.name || 'Admin'}</span>
          <span className="text-sm text-on-surface-secondary block">{user?.email}</span>
        </div>
        <div className="pt-4 border-t border-outline">
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
          >
            Sign Out
          </button>
        </div>
      </div>
    </AdminShell>
  );
}
