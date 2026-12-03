export default function StatCard({ label, value, icon, subtext }) {
  return (
    <div className="bg-surface border border-outline rounded-xl p-6">
      <div className="flex items-center justify-between mb-3">
        <span className="text-on-surface-secondary text-sm font-inter">{label}</span>
        {icon && <span className="text-2xl">{icon}</span>}
      </div>
      <div className="font-grotesk font-bold text-3xl text-on-surface">{value}</div>
      {subtext && <p className="text-xs text-on-surface-secondary mt-1">{subtext}</p>}
    </div>
  );
}
