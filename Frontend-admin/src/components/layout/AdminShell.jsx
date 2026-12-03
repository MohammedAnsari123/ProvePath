import { Link, useLocation, useNavigate } from 'react-router-dom';
import useAdminAuthStore from '../../store/adminAuthStore.js';

const navItems = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: '📊' },
  { to: '/admin/students', label: 'Students', icon: '👥' },
  { to: '/admin/skills', label: 'Skills', icon: '🧩' },
  { to: '/admin/topics', label: 'Topics', icon: '📚' },
  { to: '/admin/questions', label: 'Question Bank', icon: '❓' },
  { to: '/admin/assessments', label: 'Assessments', icon: '📝' },
  { to: '/admin/reports', label: 'Reports & Attempts', icon: '📈' },
  { to: '/admin/settings', label: 'Settings', icon: '⚙️' },
];

export default function AdminShell({ children }) {
  const { pathname } = useLocation();
  const { user, logout } = useAdminAuthStore();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/admin/login');
  }

  return (
    <div className="min-h-screen bg-background text-on-surface flex">
      <aside className="w-64 bg-surface border-r border-outline flex flex-col">
        <div className="h-16 px-6 flex items-center border-b border-outline">
          <Link to="/admin/dashboard" className="font-grotesk font-bold text-xl">
            Prove<span className="text-primary">Path</span>{' '}
            <span className="text-xs font-inter text-on-surface-secondary">Admin</span>
          </Link>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const active = pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-inter transition-colors ${
                  active
                    ? 'bg-primary/15 text-primary font-semibold'
                    : 'text-on-surface-secondary hover:text-on-surface hover:bg-background/50'
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-outline">
          <div className="text-xs text-on-surface-secondary mb-2 truncate">{user?.email}</div>
          <button
            onClick={handleLogout}
            className="w-full text-left text-sm text-red-400 hover:text-red-300 font-inter py-1"
          >
            Sign Out
          </button>
        </div>
      </aside>
      <main className="flex-1 p-8 overflow-y-auto">{children}</main>
    </div>
  );
}
