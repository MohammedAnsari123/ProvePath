import { useCallback, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { getProgress } from '../../../services/improvement.service.js';
import useAuthStore from '../../../store/authStore.js';
import BottomNavigation from '../shared/BottomNavigation.jsx';
import GlobalSearch from '../shared/GlobalSearch.jsx';
import MobileDrawer from '../shared/MobileDrawer.jsx';
import StudentNavbar from './StudentNavbar.jsx';
import StudentSidebar from './StudentSidebar.jsx';

const SIDEBAR_KEY = 'provepath_student_sidebar_collapsed';

export default function StudentLayout({ children }) {
  const { user, logout, isAuthenticated } = useAuthStore();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [latestProgress, setLatestProgress] = useState(null);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    setCollapsed(localStorage.getItem(SIDEBAR_KEY) === 'true');
  }, []);

  useEffect(() => {
    if (!isAuthenticated) return;
    getProgress()
      .then((res) => {
        const attempts = res.data || [];
        if (attempts.length > 0) {
          setLatestProgress(attempts[0].percentage ?? null);
          setNotifications(
            attempts.slice(0, 3).map((a) => ({
              id: a._id,
              category: 'Assessments',
              title: `${a.assessmentId?.title || 'Assessment'} evaluated (${a.percentage}%)`,
              description: a.passed ? 'Passed — view detailed report' : 'Review weak topics',
              to: `/reports/${a._id}`,
              read: false,
            }))
          );
        }
      })
      .catch(() => {});
  }, [isAuthenticated]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    function onKeyDown(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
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

  const isActiveAssessment =
    pathname.includes('/attempt') || pathname.includes('/coding');

  const handleAttemptGuard = useCallback(
    (e) => {
      if (
        isActiveAssessment &&
        typeof window !== 'undefined' &&
        !window.confirm('You have an active assessment. Leave this page?')
      ) {
        e.preventDefault();
      }
    },
    [isActiveAssessment]
  );

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <div className="min-h-screen bg-background text-on-surface flex">
      <aside
        className={`hidden lg:block fixed inset-y-0 left-0 z-30 border-r border-outline transition-all duration-200 ${
          collapsed ? 'w-[76px]' : 'w-[260px]'
        }`}
      >
        <StudentSidebar
          collapsed={collapsed}
          onToggleCollapse={toggleDesktop}
          latestProgress={latestProgress}
          onNavigateAttemptGuard={handleAttemptGuard}
        />
      </aside>

      <MobileDrawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        title="ProvePath Workspace"
      >
        <StudentSidebar
          mobile
          latestProgress={latestProgress}
          onItemClick={() => setMobileOpen(false)}
          onNavigateAttemptGuard={handleAttemptGuard}
        />
      </MobileDrawer>

      <div
        className={`flex-1 flex flex-col min-w-0 transition-all duration-200 ${
          collapsed ? 'lg:pl-[76px]' : 'lg:pl-[260px]'
        }`}
      >
        <StudentNavbar
          user={user}
          collapsed={collapsed}
          onToggleDesktop={toggleDesktop}
          onToggleMobile={() => setMobileOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
          onLogout={handleLogout}
          notifications={notifications}
          onNavigateAttemptGuard={handleAttemptGuard}
        />

        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 md:pb-10">
          {children}
        </main>
      </div>

      <BottomNavigation onNavigateAttemptGuard={handleAttemptGuard} />
      <GlobalSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
