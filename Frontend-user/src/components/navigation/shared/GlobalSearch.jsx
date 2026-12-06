import { useEffect, useState } from 'react';
import { ArrowRight, Clock, Search, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getAssessmentsBySkill, getSkills } from '../../../services/assessment.service.js';

const RECENT_KEY = 'provepath_student_recent_searches';

export default function GlobalSearch({ open, onClose }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [recent, setRecent] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const saved = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
      if (Array.isArray(saved)) setRecent(saved);
    } catch {
      setRecent([]);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    let active = true;
    async function search() {
      setLoading(true);
      setError('');
      try {
        const [skillsRes, assessRes] = await Promise.all([
          getSkills().catch(() => ({ data: [] })),
          getAssessmentsBySkill('javascript').catch(() => ({ data: [] })),
        ]);
        if (!active) return;

        const skillItems = (skillsRes.data || []).map((s) => ({
          id: `skill-${s._id}`,
          title: s.name,
          subtitle: 'Skill',
          to: `/skills/${s.slug}`,
        }));
        const assessItems = (assessRes.data || []).map((a) => ({
          id: `assess-${a._id}`,
          title: a.title,
          subtitle: `Assessment • ${a.difficulty || 'beginner'}`,
          to: `/assessments/${a._id}/instructions`,
        }));
        const staticPages = [
          { id: 'page-roadmap', title: 'Learning Roadmap', subtitle: 'Development', to: '/roadmap' },
          { id: 'page-gaps', title: 'Skill Gap Analysis', subtitle: 'Development', to: '/skill-gaps' },
          { id: 'page-practice', title: 'Practice Center', subtitle: 'Practice', to: '/practice' },
          { id: 'page-credentials', title: 'Credentials', subtitle: 'Career', to: '/credentials' },
          { id: 'page-evidence', title: 'Project Evidence', subtitle: 'Career', to: '/evidence' },
        ];

        const all = [...assessItems, ...skillItems, ...staticPages];
        const q = query.trim().toLowerCase();
        const filtered = q
          ? all.filter(
              (item) =>
                item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q)
            )
          : all.slice(0, 6);
        setResults(filtered);
        setSelectedIndex(0);
      } catch {
        if (active) setError('Unable to load search results.');
      } finally {
        if (active) setLoading(false);
      }
    }
    search();
    return () => {
      active = false;
    };
  }, [open, query]);

  function selectItem(item) {
    if (typeof window !== 'undefined' && query.trim()) {
      const next = [query.trim(), ...recent.filter((r) => r !== query.trim())].slice(0, 5);
      localStorage.setItem(RECENT_KEY, JSON.stringify(next));
    }
    onClose();
    navigate(item.to);
  }

  useEffect(() => {
    if (!open) return undefined;
    function onKeyDown(e) {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((i) => Math.min(results.length - 1, i + 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((i) => Math.max(0, i - 1));
      } else if (e.key === 'Enter' && results[selectedIndex]) {
        e.preventDefault();
        selectItem(results[selectedIndex]);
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
      aria-label="Global search"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-surface border border-outline rounded-xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-outline">
          <Search className="w-4 h-4 text-on-surface-secondary" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search assessments, skills, roadmap, or practice..."
            className="flex-1 bg-transparent text-sm text-on-surface placeholder:text-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-on-surface-secondary hover:text-on-surface"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {!query && recent.length > 0 && (
          <div className="px-4 py-2 border-b border-outline flex items-center gap-2 flex-wrap">
            <span className="text-[11px] text-muted flex items-center gap-1">
              <Clock className="w-3 h-3" /> Recent:
            </span>
            {recent.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setQuery(r)}
                className="text-xs px-2 py-0.5 rounded bg-background-subtle text-on-surface-secondary hover:text-on-surface"
              >
                {r}
              </button>
            ))}
          </div>
        )}

        <div className="max-h-80 overflow-y-auto p-2">
          {loading ? (
            <div className="py-8 text-center text-xs text-on-surface-secondary">Searching...</div>
          ) : error ? (
            <div className="py-8 text-center text-xs text-error">{error}</div>
          ) : results.length === 0 ? (
            <div className="py-8 text-center text-xs text-muted">
              No matching skills or assessments found.
            </div>
          ) : (
            results.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => selectItem(item)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition-colors ${
                  idx === selectedIndex
                    ? 'bg-soft-accent text-on-surface'
                    : 'text-on-surface-secondary hover:bg-surface-elevated'
                }`}
              >
                <div>
                  <div className="text-sm font-medium text-on-surface">{item.title}</div>
                  <div className="text-xs text-muted">{item.subtitle}</div>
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
