import { useState } from 'react';
import {
  BarChart3,
  BookOpen,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  HelpCircle,
  Layers,
  LayoutDashboard,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  Users,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { ADMIN_NAV_SECTIONS } from '../../../constants/navigation.js';
import BrandLogo from '../shared/BrandLogo.jsx';

const ICONS = {
  LayoutDashboard,
  BarChart3,
  Users,
  ClipboardList,
  HelpCircle,
  Layers,
  BookOpen,
  Settings,
};

export default function AdminSidebar({
  user,
  collapsed = false,
  onToggleCollapse,
  onItemClick,
  mobile = false,
}) {
  const { pathname } = useLocation();
  const userRole = user?.role || 'admin';
  const [openGroups, setOpenGroups] = useState(() => {
    const initial = {};
    ADMIN_NAV_SECTIONS.forEach((s) => {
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
        <div className="h-16 px-4 flex items-center border-b border-outline flex-shrink-0">
          <BrandLogo collapsed={collapsed} />
        </div>
      )}

      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {ADMIN_NAV_SECTIONS.map((section) => {
          const visibleItems = section.items.filter(
            (item) => !item.roles || item.roles.includes(userRole)
          );
          if (visibleItems.length === 0) return null;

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
                  {visibleItems.map((item) => {
                    const Icon = ICONS[item.icon] || LayoutDashboard;
                    const active = pathname === item.to || pathname.startsWith(`${item.to}/`);
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        title={collapsed ? item.label : undefined}
                        onClick={() => onItemClick?.()}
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
          <div className="px-3 py-2 rounded-lg bg-surface border border-outline">
            <div className="text-[10px] uppercase tracking-wider text-muted">Access Level</div>
            <div className="text-xs font-mono font-semibold text-primary mt-0.5">
              {userRole === 'super_admin' ? 'SUPER_ADMIN' : 'ADMIN'}
            </div>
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
