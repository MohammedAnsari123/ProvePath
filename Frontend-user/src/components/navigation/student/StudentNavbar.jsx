import { HelpCircle, Play, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ThemeToggle } from '../../../../../packages/theme/src/index.js';
import BrandLogo from '../shared/BrandLogo.jsx';
import Breadcrumbs from '../shared/Breadcrumbs.jsx';
import NotificationCenter from '../shared/NotificationCenter.jsx';
import SidebarToggle from '../shared/SidebarToggle.jsx';
import UserProfileMenu from '../shared/UserProfileMenu.jsx';

export default function StudentNavbar({
  user,
  collapsed,
  onToggleDesktop,
  onToggleMobile,
  onOpenSearch,
  onLogout,
  notifications = [],
  onNavigateAttemptGuard,
}) {
  return (
    <header className="sticky top-0 z-40 h-16 bg-surface/95 backdrop-blur border-b border-outline px-4 lg:px-6 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <SidebarToggle
          collapsed={collapsed}
          onToggleDesktop={onToggleDesktop}
          onToggleMobile={onToggleMobile}
        />
        <div className="lg:hidden">
          <BrandLogo subtitle="" />
        </div>
        <Breadcrumbs homePath="/dashboard" homeLabel="Workspace" />
      </div>

      <div className="flex items-center gap-2 sm:gap-2.5">
        <button
          type="button"
          onClick={onOpenSearch}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-background-subtle border border-outline text-xs text-on-surface-secondary hover:text-on-surface transition-colors"
          aria-label="Open global search (Ctrl+K)"
        >
          <Search className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Search...</span>
          <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-surface text-muted rounded border border-outline">
            Ctrl+K
          </kbd>
        </button>

        <Link
          to="/assessments"
          onClick={(e) => onNavigateAttemptGuard?.(e, '/assessments')}
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-on-primary font-semibold text-xs hover:bg-primary-hover transition-colors"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>Start Assessment</span>
        </Link>

        <ThemeToggle compact />

        <NotificationCenter notifications={notifications} />

        <Link
          to="/improvement"
          onClick={(e) => onNavigateAttemptGuard?.(e, '/improvement')}
          className="hidden sm:inline-flex p-2 rounded-lg text-on-surface-secondary hover:text-on-surface hover:bg-surface-elevated transition-colors"
          title="Help & Skill Intelligence"
          aria-label="Help and Skill Intelligence"
        >
          <HelpCircle className="w-4 h-4" />
        </Link>

        <UserProfileMenu
          user={user}
          onLogout={onLogout}
          onNavigateAttemptGuard={onNavigateAttemptGuard}
        />
      </div>
    </header>
  );
}
