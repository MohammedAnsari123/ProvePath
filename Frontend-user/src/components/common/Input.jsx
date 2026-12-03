export default function Input({ label, error, className = '', ...props }) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="text-sm font-inter font-medium text-on-surface-secondary">{label}</label>
      )}
      <input
        className={`w-full bg-surface border border-outline rounded-lg px-4 py-2.5 text-on-surface font-inter text-sm placeholder:text-on-surface-secondary/60 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors ${error ? 'border-red-500' : ''} ${className}`}
        {...props}
      />
      {error && <span className="text-xs text-red-400 font-inter">{error}</span>}
    </div>
  );
}
