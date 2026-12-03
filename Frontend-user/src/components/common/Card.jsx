export default function Card({ children, className = '' }) {
  return (
    <div className={`bg-surface border border-outline rounded-xl p-6 ${className}`}>{children}</div>
  );
}
