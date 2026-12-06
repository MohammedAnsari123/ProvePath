import { Search } from 'lucide-react';
import { ThemeToggle } from '../../../../../packages/theme/src/index.js';
import AdminProfileMenu from '../shared/AdminProfileMenu.jsx';
import BrandLogo from '../shared/BrandLogo.jsx';
import Breadcrumbs from '../shared/Breadcrumbs.jsx';
import SidebarToggle from '../shared/SidebarToggle.jsx';
import SystemHealthBadge from '../shared/SystemHealthBadge.jsx';

export default function AdminNavbar({
  user,
  collapsed,
  onToggleDesktop,
  onToggleMobile,
  onOpenCommandPalette,
  onLogout,
}) {
  const modeLabel = import.meta.env?.MODE === 'production' ? 'Production' : 'Development';

  return (
    <header className="sticky top-0 z-40 h-16 bg-surface/95 backdrop-blur border-b border-outline px-4 lg:px-6 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <SidebarToggle
          collapsed={collapsed}
          onToggleDesktop={onToggleDesktop}
          onToggleMobile={onToggleMobile}
        />
        <div className="lg:hidden">
          <BrandLogo />
        </div>
        <Breadcrumbs />
      </div>

      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={onOpenCommandPalette}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-background-subtle border border-outline text-xs text-on-surface-secondary hover:text-on-surface transition-colors"
          aria-label="Open admin command palette (Ctrl+K)"
        >
          <Search className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Search / Command...</span>
          <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-surface text-muted rounded border border-outline">
            Ctrl+K
          </kbd>
        </button>

        <SystemHealthBadge />

        <ThemeToggle compact />

        <span className="hidden lg:inline-block px-2 py-1 rounded bg-background-subtle border border-outline text-[10px] font-mono uppercase text-on-surface-secondary">
          {modeLabel}
        </span>

        <AdminProfileMenu user={user} onLogout={onLogout} />
      </div>
    </header>
  );
}
