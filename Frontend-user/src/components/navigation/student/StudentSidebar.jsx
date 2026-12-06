import { useState } from 'react';
import {
  Award,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Code2,
  FolderGit2,
  History,
  LayoutDashboard,
  Map,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  Sparkles,
  Target,
  TrendingUp,
  User,
  Zap,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { STUDENT_NAV_SECTIONS } from '../../../constants/navigation.js';
import BrandLogo from '../shared/BrandLogo.jsx';

const ICONS = {
  LayoutDashboard,
  ClipboardCheck,
  Code2,
  History,
  Sparkles,
  Target,
  Map,
  Zap,
  TrendingUp,
  Award,
  FolderGit2,
  User,
  Settings,
};

export default function StudentSidebar({
  collapsed = false,
  onToggleCollapse,
  latestProgress = null,
  onItemClick,
  onNavigateAttemptGuard,
  mobile = false,
}) {
  const { pathname } = useLocation();
  const [openGroups, setOpenGroups] = useState(() => {
    const initial = {};
    STUDENT_NAV_SECTIONS.forEach((s) => {
      initial[s.id] = true;
    });
    return initial;
  });

  function toggleGroup(id) {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <div className="flex flex-col h-full bg-sidebar text-on-surface">
      {!mobile && (
        <div className="h-16 px-4 flex items-center justify-between border-b border-outline flex-shrink-0">
          <BrandLogo collapsed={collapsed} />
        </div>
      )}

      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {STUDENT_NAV_SECTIONS.map((section) => {
          const isOpen = openGroups[section.id] !== false;
          return (
            <div key={section.id}>
              {!collapsed && (
                <button
                  type="button"
                  onClick={() => toggleGroup(section.id)}
                  className="w-full flex items-center justify-between px-2.5 mb-1.5 text-[10px] font-semibold tracking-wider uppercase text-muted hover:text-on-surface-secondary"
                >
                  <span>{section.label}</span>
                  {isOpen ? (
                    <ChevronDown className="w-3 h-3" />
                  ) : (
                    <ChevronRight className="w-3 h-3" />
                  )}
                </button>
              )}

              {(collapsed || isOpen) && (
                <div className="space-y-0.5">
                  {section.items.map((item) => {
                    const Icon = ICONS[item.icon] || LayoutDashboard;
                    const active =
                      pathname === item.to ||
                      (item.to !== '/dashboard' && pathname.startsWith(`${item.to}/`));

                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        title={collapsed ? item.label : undefined}
                        onClick={(e) => {
                          onNavigateAttemptGuard?.(e, item.to);
                          onItemClick?.();
                        }}
                        className={`relative flex items-center gap-3 px-2.5 py-2 rounded-lg text-sm transition-all duration-150 ${
                          collapsed ? 'justify-center' : ''
                        } ${
                          active
                            ? 'bg-soft-accent text-on-surface font-semibold'
                            : 'text-on-surface-secondary hover:text-on-surface hover:bg-surface-elevated'
                        }`}
                      >
                        {active && (
                          <span className="absolute left-0 top-1.5 bottom-1.5 w-0.5 rounded-r bg-primary" />
                        )}
                        <Icon
                          className={`w-[18px] h-[18px] flex-shrink-0 ${
                            active ? 'text-primary' : 'text-on-surface-secondary'
                          }`}
                        />
                        {!collapsed && <span className="truncate">{item.label}</span>}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="p-3 border-t border-outline space-y-2 flex-shrink-0">
        {!collapsed && (
          <div className="p-3 rounded-lg bg-surface border border-outline">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-on-surface-secondary">Latest Score</span>
              <span className="font-mono font-semibold text-primary">
                {latestProgress !== null ? `${latestProgress}%` : 'No attempts'}
              </span>
            </div>
            {latestProgress !== null ? (
              <div className="w-full h-1.5 rounded-full bg-background-subtle overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all"
                  style={{ width: `${Math.min(100, Math.max(0, latestProgress))}%` }}
                />
              </div>
            ) : (
              <p className="text-[11px] text-muted">
                Complete an assessment to track progress.
              </p>
            )}
          </div>
        )}

        {!mobile && onToggleCollapse && (
          <button
            type="button"
            onClick={onToggleCollapse}
            className="w-full flex items-center justify-center gap-2 px-2.5 py-2 rounded-lg text-xs text-on-surface-secondary hover:text-on-surface hover:bg-surface-elevated transition-colors"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? (
              <PanelLeftOpen className="w-4 h-4" />
            ) : (
              <>
                <PanelLeftClose className="w-4 h-4" />
                <span>Collapse sidebar</span>
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
