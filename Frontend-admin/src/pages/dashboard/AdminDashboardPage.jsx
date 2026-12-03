import { useEffect, useState } from 'react';
import AdminShell from '../../components/layout/AdminShell.jsx';
import StatCard from '../../components/common/StatCard.jsx';
import { getDashboardStats } from '../../services/admin.service.js';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalAttempts: 0,
    totalAssessments: 0,
    totalSkills: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboardStats()
      .then((res) => setStats(res.data || {}))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <AdminShell>
      <div className="mb-8">
        <h1 className="font-grotesk font-bold text-3xl text-on-surface mb-1">Admin Dashboard</h1>
        <p className="text-on-surface-secondary text-sm">Overview of ProvePath platform activity</p>
      </div>

      {loading ? (
        <div className="text-on-surface-secondary">Loading metrics...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard label="Total Students" value={stats.totalStudents ?? 0} icon="👥" />
          <StatCard label="Total Attempts" value={stats.totalAttempts ?? 0} icon="📊" />
          <StatCard label="Published Assessments" value={stats.totalAssessments ?? 0} icon="📝" />
          <StatCard label="Active Skills" value={stats.totalSkills ?? 0} icon="🧩" />
        </div>
      )}
    </AdminShell>
  );
}
