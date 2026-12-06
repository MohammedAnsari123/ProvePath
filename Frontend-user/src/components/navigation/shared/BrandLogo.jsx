import { ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function BrandLogo({ to = '/dashboard', subtitle = 'Student Workspace', collapsed = false }) {
  return (
    <Link
      to={to}
      className="flex items-center gap-2.5 text-on-surface hover:opacity-90 transition-opacity focus:outline-none"
      aria-label="ProvePath Home"
    >
      <div className="w-8 h-8 rounded-lg bg-soft-accent border border-outline flex items-center justify-center flex-shrink-0">
        <ShieldCheck className="w-4 h-4 text-primary" />
      </div>
      {!collapsed && (
        <div className="leading-tight">
          <div className="font-display font-bold text-base tracking-tight text-on-surface">
            Prove<span className="text-primary">Path</span>
          </div>
          {subtitle && (
            <div className="text-[10px] font-medium uppercase tracking-wider text-muted">
              {subtitle}
            </div>
          )}
        </div>
      )}
    </Link>
  );
}
