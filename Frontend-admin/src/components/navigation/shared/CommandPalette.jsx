import { useEffect, useState } from 'react';
import { ArrowRight, Search, Terminal, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ADMIN_NAV_SECTIONS } from '../../../constants/navigation.js';
import { getStudents } from '../../../services/admin.service.js';

export default function CommandPalette({ open, onClose, userRole = 'admin' }) {
  const [query, setQuery] = useState('');
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return undefined;
    let active = true;
    async function load() {
      setLoading(true);
      const navActions = ADMIN_NAV_SECTIONS.flatMap((s) =>
        s.items
          .filter((item) => !item.roles || item.roles.includes(userRole))
          .map((item) => ({
            id: `nav-${item.to}`,
            title: item.label,
            subtitle: s.label,
            to: item.to,
          }))
      );

      let studentItems = [];
      if (query.trim().length >= 2) {
        try {
          const res = await getStudents(1, 5, query.trim());
          studentItems = (res.data?.students || []).map((st) => ({
            id: `student-${st._id}`,
            title: st.name,
            subtitle: `Student • ${st.email}`,
            to: `/admin/students/${st._id}`,
          }));
        } catch {
          studentItems = [];
        }
      }

      if (!active) return;
      const q = query.trim().toLowerCase();
      const filteredNav = q
        ? navActions.filter(
            (n) => n.title.toLowerCase().includes(q) || n.subtitle.toLowerCase().includes(q)
          )
        : navActions;

      setItems([...studentItems, ...filteredNav]);
      setSelectedIndex(0);
      setLoading(false);
    }
    load();
    return () => {
      active = false;
    };
  }, [open, query, userRole]);

  useEffect(() => {
    if (!open) return undefined;
    function onKeyDown(e) {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((i) => Math.min(items.length - 1, i + 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((i) => Math.max(0, i - 1));
      } else if (e.key === 'Enter' && items[selectedIndex]) {
        e.preventDefault();
        onClose();
        navigate(items[selectedIndex].to);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Admin command palette"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-surface border border-outline rounded-xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-outline">
          <Terminal className="w-4 h-4 text-primary" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to admin module or search students..."
            className="flex-1 bg-transparent text-sm text-on-surface placeholder:text-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-on-surface-secondary hover:text-on-surface"
            aria-label="Close command palette"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {loading ? (
            <div className="py-6 text-center text-xs text-on-surface-secondary flex items-center justify-center gap-2">
              <Search className="w-3.5 h-3.5 animate-pulse" /> Searching records...
            </div>
          ) : items.length === 0 ? (
            <div className="py-8 text-center text-xs text-muted">
              No matching admin modules or students found.
            </div>
          ) : (
            items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onClose();
                  navigate(item.to);
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition-colors ${
                  idx === selectedIndex
                    ? 'bg-soft-accent text-on-surface'
                    : 'text-on-surface-secondary hover:bg-surface-elevated'
                }`}
              >
                <div>
                  <div className="text-sm font-medium text-on-surface">{item.title}</div>
                  <div className="text-[11px] text-muted">{item.subtitle}</div>
                </div>
                <ArrowRight className="w-4 h-4 text-primary" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
