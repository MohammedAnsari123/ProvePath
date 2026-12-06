import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useAdminAuthStore from '../../../store/adminAuthStore.js';
import CommandPalette from '../shared/CommandPalette.jsx';
import MobileDrawer from '../shared/MobileDrawer.jsx';
import AdminNavbar from './AdminNavbar.jsx';
import AdminSidebar from './AdminSidebar.jsx';

const SIDEBAR_KEY = 'provepath_admin_sidebar_collapsed';

export default function AdminLayout({ children }) {
  const { user, logout } = useAdminAuthStore();
  const navigate = useNavigate();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    setCollapsed(localStorage.getItem(SIDEBAR_KEY) === 'true');
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    function onKeyDown(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleDesktop = useCallback(() => {
    setCollapsed((prev) => {
      const next = !prev;
      if (typeof window !== 'undefined') localStorage.setItem(SIDEBAR_KEY, String(next));
      return next;
    });
  }, []);

  function handleLogout() {
    logout();
    navigate('/admin/login');
  }

  return (
    <div className="min-h-screen bg-background text-on-surface flex">
      <aside
        className={`hidden lg:block fixed inset-y-0 left-0 z-30 border-r border-outline transition-all duration-200 ${
          collapsed ? 'w-[76px]' : 'w-[260px]'
        }`}
      >
        <AdminSidebar user={user} collapsed={collapsed} onToggleCollapse={toggleDesktop} />
      </aside>

      <MobileDrawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        title="ProvePath Admin"
      >
        <AdminSidebar user={user} mobile onItemClick={() => setMobileOpen(false)} />
      </MobileDrawer>

      <div
        className={`flex-1 flex flex-col min-w-0 transition-all duration-200 ${
          collapsed ? 'lg:pl-[76px]' : 'lg:pl-[260px]'
        }`}
      >
        <AdminNavbar
          user={user}
          collapsed={collapsed}
          onToggleDesktop={toggleDesktop}
          onToggleMobile={() => setMobileOpen(true)}
          onOpenCommandPalette={() => setPaletteOpen(true)}
          onLogout={handleLogout}
        />
        <main className="flex-1 p-6 lg:p-8 overflow-y-auto">{children}</main>
      </div>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        userRole={user?.role || 'admin'}
      />
    </div>
  );
}
