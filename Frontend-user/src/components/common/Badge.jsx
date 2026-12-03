export default function Badge({ children, variant = 'default', className = '' }) {
  const variants = {
    default: 'bg-surface text-on-surface-secondary border-outline',
    success: 'bg-primary/10 text-primary border-primary/20',
    danger: 'bg-red-500/10 text-red-400 border-red-500/20',
    warning: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    info: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  };
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-inter font-medium border ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
