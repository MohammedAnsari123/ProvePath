export default function ErrorMessage({ message, className = '' }) {
  if (!message) return null;
  return (
    <div
      className={`bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3 text-red-400 text-sm font-inter ${className}`}
    >
      {message}
    </div>
  );
}
