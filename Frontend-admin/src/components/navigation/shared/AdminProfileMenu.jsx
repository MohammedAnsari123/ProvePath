import { useEffect, useRef, useState } from 'react';
import { ChevronDown, LogOut, Settings, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function AdminProfileMenu({ user, onLogout }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return undefined;
    function handleOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) setOpen(false);
    }
    function handleEscape(e) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const roleLabel = user?.role === 'super_admin' ? 'Super Admin' : 'Admin';

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 pl-2 pr-2.5 py-1.5 rounded-lg bg-surface border border-outline hover:bg-surface-elevated transition-colors"
        aria-expanded={open}
        aria-label="Admin profile menu"
      >
        <ShieldCheck className="w-4 h-4 text-primary" />
        <span className="hidden sm:inline text-xs font-medium text-on-surface max-w-[110px] truncate">
          {user?.name || roleLabel}
        </span>
        <ChevronDown className="w-3.5 h-3.5 text-on-surface-secondary" />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-56 bg-surface border border-outline rounded-xl shadow-2xl z-50 py-1.5">
          <div className="px-3.5 py-2 border-b border-outline">
            <div className="text-xs font-semibold text-on-surface truncate">
              {user?.name || 'Administrator'}
            </div>
            <div className="text-[11px] text-muted truncate">{user?.email || ''}</div>
            <span className="inline-block mt-1 px-1.5 py-0.5 rounded bg-soft-accent text-primary font-mono text-[10px] uppercase">
              {roleLabel}
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              navigate('/admin/settings');
            }}
            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-on-surface-secondary hover:text-on-surface hover:bg-surface-elevated"
          >
            <Settings className="w-3.5 h-3.5" /> System &amp; Theme Settings
          </button>
          <div className="border-t border-outline mt-1 pt-1">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onLogout();
              }}
              className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-error hover:bg-surface-elevated"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
