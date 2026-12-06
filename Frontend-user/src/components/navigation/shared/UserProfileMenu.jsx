import { useEffect, useRef, useState } from 'react';
import { ChevronDown, HelpCircle, LogOut, Settings, Shield, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function UserProfileMenu({ user, onLogout, onNavigateAttemptGuard }) {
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

  function go(to) {
    setOpen(false);
    if (onNavigateAttemptGuard) {
      let blocked = false;
      onNavigateAttemptGuard({ preventDefault: () => { blocked = true; } }, to);
      if (blocked) return;
    }
    navigate(to);
  }

  const initials = (user?.name || 'S')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 pl-2 pr-2.5 py-1.5 rounded-lg bg-surface border border-outline hover:bg-surface-elevated transition-colors"
        aria-expanded={open}
        aria-label="User profile menu"
      >
        <div className="w-6 h-6 rounded-md bg-soft-accent text-primary font-mono text-xs font-bold flex items-center justify-center">
          {initials}
        </div>
        <span className="hidden sm:inline text-xs font-medium text-on-surface max-w-[110px] truncate">
          {user?.name || 'Student'}
        </span>
        <ChevronDown className="w-3.5 h-3.5 text-on-surface-secondary" />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-56 bg-surface border border-outline rounded-xl shadow-2xl z-50 py-1.5">
          <div className="px-3.5 py-2 border-b border-outline">
            <div className="text-xs font-semibold text-on-surface truncate">
              {user?.name || 'Student'}
            </div>
            <div className="text-[11px] text-muted truncate">{user?.email || ''}</div>
          </div>
          <button
            type="button"
            onClick={() => go('/profile')}
            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-on-surface-secondary hover:text-on-surface hover:bg-surface-elevated"
          >
            <User className="w-3.5 h-3.5" /> My Profile
          </button>
          <button
            type="button"
            onClick={() => go('/settings')}
            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-on-surface-secondary hover:text-on-surface hover:bg-surface-elevated"
          >
            <Settings className="w-3.5 h-3.5" /> Preferences &amp; Theme
          </button>
          <button
            type="button"
            onClick={() => go('/settings')}
            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-on-surface-secondary hover:text-on-surface hover:bg-surface-elevated"
          >
            <Shield className="w-3.5 h-3.5" /> Security
          </button>
          <button
            type="button"
            onClick={() => go('/improvement')}
            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-on-surface-secondary hover:text-on-surface hover:bg-surface-elevated"
          >
            <HelpCircle className="w-3.5 h-3.5" /> Help &amp; Guidance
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
              <LogOut className="w-3.5 h-3.5" /> Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
