import { Menu, PanelLeftClose, PanelLeftOpen } from 'lucide-react';

export default function SidebarToggle({ collapsed, onToggleDesktop, onToggleMobile }) {
  return (
    <>
      <button
        type="button"
        onClick={onToggleMobile}
        className="lg:hidden p-2 rounded-lg text-on-surface-secondary hover:text-on-surface hover:bg-surface-elevated transition-colors"
        aria-label="Open navigation menu"
      >
        <Menu className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={onToggleDesktop}
        className="hidden lg:inline-flex p-2 rounded-lg text-on-surface-secondary hover:text-on-surface hover:bg-surface-elevated transition-colors"
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
      </button>
    </>
  );
}
