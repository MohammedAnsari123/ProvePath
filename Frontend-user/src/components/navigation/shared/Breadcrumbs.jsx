import { ChevronRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { STUDENT_BREADCRUMB_LABELS } from '../../../constants/navigation.js';

export default function Breadcrumbs({ homePath = '/dashboard', homeLabel = 'Workspace' }) {
  const { pathname } = useLocation();
  const segments = pathname.split('/').filter(Boolean);

  if (segments.length === 0) return null;

  const crumbs = segments.map((seg, idx) => {
    const path = `/${segments.slice(0, idx + 1).join('/')}`;
    const isId = /^[0-9a-fA-F]{16,}$/.test(seg);
    const label =
      STUDENT_BREADCRUMB_LABELS[seg] ||
      (isId ? 'Details' : seg.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()));
    return { path, label, isLast: idx === segments.length - 1 };
  });

  return (
    <nav aria-label="Breadcrumb" className="hidden md:flex items-center gap-1.5 text-xs">
      <Link to={homePath} className="text-muted hover:text-on-surface transition-colors">
        {homeLabel}
      </Link>
      {crumbs.map((c) => (
        <span key={c.path} className="flex items-center gap-1.5">
          <ChevronRight className="w-3.5 h-3.5 text-muted" />
          {c.isLast ? (
            <span className="text-on-surface font-medium">{c.label}</span>
          ) : (
            <Link to={c.path} className="text-on-surface-secondary hover:text-on-surface transition-colors">
              {c.label}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}
