import { useEffect } from 'react';
import { X } from 'lucide-react';

export default function MobileDrawer({ open, onClose, title = 'Navigation', children }) {
  useEffect(() => {
    if (!open) return undefined;
    function onKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden flex" role="dialog" aria-modal="true" aria-label={title}>
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      <div className="relative w-72 max-w-[85vw] bg-sidebar border-r border-outline h-full flex flex-col z-10 overflow-y-auto">
        <div className="flex items-center justify-between px-4 h-16 border-b border-outline">
          <span className="font-display font-bold text-sm text-on-surface">{title}</span>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-on-surface-secondary hover:text-on-surface hover:bg-surface-elevated"
            aria-label="Close navigation menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
