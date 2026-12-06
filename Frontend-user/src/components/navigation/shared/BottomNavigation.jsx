import { ClipboardCheck, LayoutDashboard, TrendingUp, User, Zap } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { STUDENT_MOBILE_TABS } from '../../../constants/navigation.js';

const ICONS = {
  LayoutDashboard,
  ClipboardCheck,
  Zap,
  TrendingUp,
  User,
};

export default function BottomNavigation({ onNavigateAttemptGuard }) {
  const { pathname } = useLocation();

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-surface/95 backdrop-blur border-t border-outline px-2 py-1.5"
    >
      <div className="grid grid-cols-5 gap-1">
        {STUDENT_MOBILE_TABS.map((tab) => {
          const Icon = ICONS[tab.icon] || LayoutDashboard;
          const active = pathname === tab.to || pathname.startsWith(`${tab.to}/`);
          return (
            <Link
              key={tab.to}
              to={tab.to}
              onClick={(e) => onNavigateAttemptGuard?.(e, tab.to)}
              className={`flex flex-col items-center justify-center py-1 rounded-lg text-[11px] transition-colors ${
                active ? 'text-primary font-semibold' : 'text-on-surface-secondary hover:text-on-surface'
              }`}
            >
              <Icon className="w-4 h-4 mb-0.5" />
              <span>{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
