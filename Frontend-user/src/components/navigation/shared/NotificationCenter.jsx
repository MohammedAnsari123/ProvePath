import { useEffect, useRef, useState } from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CATEGORIES = ['All', 'Unread', 'Assessments', 'Learning', 'System'];

export default function NotificationCenter({ notifications = [], onMarkAllRead }) {
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('All');
  const [readIds, setReadIds] = useState({});
  const containerRef = useRef(null);
  const navigate = useNavigate();

  const enriched = notifications.map((n) => ({
    ...n,
    read: n.read || Boolean(readIds[n.id]),
  }));
  const unreadCount = enriched.filter((n) => !n.read).length;

  const filtered = enriched.filter((n) => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Unread') return !n.read;
    return n.category === activeTab;
  });

  useEffect(() => {
    if (!open) return undefined;
    function handleOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) setOpen(false);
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

  function handleMarkAll() {
    const next = {};
    enriched.forEach((n) => {
      next[n.id] = true;
    });
    setReadIds(next);
    onMarkAllRead?.();
  }

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="relative p-2 rounded-lg text-on-surface-secondary hover:text-on-surface hover:bg-surface-elevated transition-colors"
        aria-label="Notifications"
        aria-expanded={open}
      >
        <Bell className="w-4 h-4" />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary" />
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-surface border border-outline rounded-xl shadow-2xl z-50 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-outline">
            <span className="text-sm font-semibold text-on-surface">Notifications</span>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={handleMarkAll}
                className="text-xs text-primary hover:underline flex items-center gap-1"
              >
                <CheckCheck className="w-3.5 h-3.5" /> Mark all read
              </button>
            )}
          </div>

          <div className="flex gap-1 px-3 py-2 border-b border-outline overflow-x-auto">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveTab(cat)}
                className={`px-2.5 py-1 rounded-md text-xs whitespace-nowrap transition-colors ${
                  activeTab === cat
                    ? 'bg-soft-accent text-primary font-medium'
                    : 'text-on-surface-secondary hover:text-on-surface'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="max-h-72 overflow-y-auto divide-y divide-outline">
            {filtered.length === 0 ? (
              <div className="py-8 px-4 text-center text-xs text-muted">
                No notifications in {activeTab}.
              </div>
            ) : (
              filtered.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setReadIds((p) => ({ ...p, [item.id]: true }));
                    setOpen(false);
                    if (item.to) navigate(item.to);
                  }}
                  className="w-full text-left px-4 py-3 hover:bg-surface-elevated transition-colors flex items-start gap-2.5"
                >
                  <span
                    className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                      item.read ? 'bg-transparent' : 'bg-primary'
                    }`}
                  />
                  <div>
                    <div className="text-xs font-medium text-on-surface">{item.title}</div>
                    {item.description && (
                      <div className="text-[11px] text-on-surface-secondary mt-0.5">
                        {item.description}
                      </div>
                    )}
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
