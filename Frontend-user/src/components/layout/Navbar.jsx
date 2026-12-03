import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../../store/authStore.js';

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <nav className="bg-surface border-b border-outline sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <Link to="/dashboard" className="font-grotesk font-bold text-xl text-on-surface">
          Prove<span className="text-primary">Path</span>
        </Link>
        <div className="flex items-center gap-4">
          <Link
            to="/assessments"
            className="text-on-surface-secondary hover:text-on-surface text-sm font-inter transition-colors"
          >
            Assessments
          </Link>
          <Link
            to="/analytics/history"
            className="text-on-surface-secondary hover:text-on-surface text-sm font-inter transition-colors"
          >
            History
          </Link>
          <Link
            to="/profile"
            className="text-on-surface-secondary hover:text-on-surface text-sm font-inter transition-colors"
          >
            {user?.name || 'Profile'}
          </Link>
          <Link
            to="/settings"
            className="text-on-surface-secondary hover:text-on-surface text-sm font-inter transition-colors"
          >
            Settings
          </Link>
          <button
            onClick={handleLogout}
            className="text-on-surface-secondary hover:text-red-400 text-sm font-inter transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
