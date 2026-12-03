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
        <div className="flex items-center gap-4 overflow-x-auto">
          <Link
            to="/assessments"
            className="text-on-surface-secondary hover:text-on-surface text-sm font-inter transition-colors whitespace-nowrap"
          >
            Assessments
          </Link>
          <Link
            to="/improvement"
            className="text-on-surface-secondary hover:text-on-surface text-sm font-inter transition-colors whitespace-nowrap"
          >
            Improvement
          </Link>
          <Link
            to="/practice"
            className="text-on-surface-secondary hover:text-on-surface text-sm font-inter transition-colors whitespace-nowrap"
          >
            Practice
          </Link>
          <Link
            to="/progress"
            className="text-on-surface-secondary hover:text-on-surface text-sm font-inter transition-colors whitespace-nowrap"
          >
            Progress
          </Link>
          <Link
            to="/credentials"
            className="text-on-surface-secondary hover:text-on-surface text-sm font-inter transition-colors whitespace-nowrap"
          >
            Credentials
          </Link>
          <Link
            to="/evidence"
            className="text-on-surface-secondary hover:text-on-surface text-sm font-inter transition-colors whitespace-nowrap"
          >
            Evidence
          </Link>
          <Link
            to="/profile"
            className="text-on-surface-secondary hover:text-on-surface text-sm font-inter transition-colors whitespace-nowrap"
          >
            {user?.name || 'Profile'}
          </Link>
          <button
            onClick={handleLogout}
            className="text-on-surface-secondary hover:text-red-400 text-sm font-inter transition-colors whitespace-nowrap"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
