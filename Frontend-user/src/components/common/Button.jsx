export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  type = 'button',
  disabled = false,
  loading = false,
}) {
  const base =
    'inline-flex items-center justify-center font-body font-semibold rounded-lg transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-primary/40';
  const variants = {
    primary: 'bg-primary text-on-primary hover:bg-primary-hover disabled:opacity-50',
    secondary:
      'bg-surface border border-outline text-on-surface hover:bg-surface-elevated disabled:opacity-50',
    danger: 'bg-error text-white hover:opacity-90 disabled:opacity-50',
    ghost: 'text-on-surface-secondary hover:text-on-surface hover:bg-surface-elevated disabled:opacity-50',
  };
  const sizes = { sm: 'px-3 py-1.5 text-xs', md: 'px-4 py-2.5 text-sm', lg: 'px-6 py-3 text-base' };
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {loading ? <span className="animate-spin mr-2">⟳</span> : null}
      {children}
    </button>
  );
}
