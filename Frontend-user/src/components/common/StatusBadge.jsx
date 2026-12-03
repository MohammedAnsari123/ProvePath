export function StatusBadge({ label, value }) {
  return (
    <span className="font-mono text-xs text-on-surface-variant">
      {label}: <strong className="text-primary">{value}</strong>
    </span>
  );
}
