import { Monitor, Moon, Sun } from 'lucide-react';
import { useTheme } from './ThemeProvider.jsx';

export function ThemeToggle({ compact = false }) {
  const { theme, resolvedTheme, setTheme, toggleTheme } = useTheme();

  if (compact) {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        className="p-2 rounded-lg border border-[var(--pp-border)] bg-[var(--pp-surface)] text-[var(--pp-text-secondary)] hover:text-[var(--pp-text)] hover:bg-[var(--pp-surface-elevated)] transition-colors"
        aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} theme`}
        title={`Theme: ${resolvedTheme === 'dark' ? 'Dark' : 'Light'} (click to toggle)`}
      >
        {resolvedTheme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
      </button>
    );
  }

  const options = [
    { id: 'light', label: 'Light', Icon: Sun },
    { id: 'dark', label: 'Dark', Icon: Moon },
    { id: 'system', label: 'System', Icon: Monitor },
  ];

  return (
    <div
      className="inline-flex items-center p-0.5 rounded-lg border border-[var(--pp-border)] bg-[var(--pp-bg-subtle)]"
      role="group"
      aria-label="Theme selector"
    >
      {options.map(({ id, label, Icon }) => {
        const active = theme === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => setTheme(id)}
            className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium transition-colors ${
              active
                ? 'bg-[var(--pp-surface)] text-[var(--pp-text)] shadow-sm'
                : 'text-[var(--pp-text-muted)] hover:text-[var(--pp-text)]'
            }`}
            aria-pressed={active}
            title={`${label} theme`}
          >
            <Icon className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
