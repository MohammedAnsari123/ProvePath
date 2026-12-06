export default function Badge({ children, variant = 'default', className = '' }) {
  const variants = {
    default: 'bg-background-subtle text-on-surface-secondary border-outline',
    success: 'bg-soft-accent text-primary border-primary/20',
    danger: 'bg-error/10 text-error border-error/25',
    warning: 'bg-warning/10 text-warning border-warning/25',
    info: 'bg-info/10 text-info border-info/25',
  };
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-body font-medium border ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
