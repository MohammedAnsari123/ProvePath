import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Badge from '../../components/common/Badge.jsx';
import DataTable from '../../components/common/DataTable.jsx';
import StatCard from '../../components/common/StatCard.jsx';
import AdminShell from '../../components/layout/AdminShell.jsx';
import { getAllAttempts, getDashboardStats } from '../../services/admin.service.js';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalAttempts: 0,
    totalAssessments: 0,
    totalSkills: 0,
  });
  const [recentAttempts, setRecentAttempts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getDashboardStats().catch(() => ({ data: {} })),
      getAllAttempts(1, 8).catch(() => ({ data: { attempts: [] } })),
    ])
      .then(([statsRes, attRes]) => {
        setStats(statsRes.data || {});
        setRecentAttempts(attRes.data?.attempts || []);
      })
      .finally(() => setLoading(false));
  }, []);

  const attemptColumns = [
    {
      key: 'student',
      label: 'Student',
      render: (r) => r.userId?.name || r.userId?.email || '—',
    },
    { key: 'assessment', label: 'Assessment', render: (r) => r.assessmentId?.title || '—' },
    {
      key: 'percentage',
      label: 'Score',
      render: (r) => <span className="font-mono font-semibold">{r.percentage ?? 0}%</span>,
    },
    {
      key: 'status',
      label: 'Status',
      render: (r) => (
        <Badge variant={r.passed ? 'success' : r.status === 'evaluated' ? 'danger' : 'warning'}>
          {r.status === 'evaluated' ? (r.passed ? 'Passed' : 'Failed') : r.status}
        </Badge>
      ),
    },
    {
      key: 'createdAt',
      label: 'Submitted',
      render: (r) => new Date(r.createdAt).toLocaleDateString(),
    },
  ];

  return (
    <AdminShell>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-muted mb-1">
            Platform Operations
          </p>
          <h1 className="font-display font-bold text-3xl text-on-surface">Admin Dashboard</h1>
        </div>
        <div className="flex gap-2">
          <Link
            to="/admin/questions"
            className="px-3.5 py-2 rounded-lg border border-outline bg-surface text-xs font-medium text-on-surface hover:bg-surface-elevated transition-colors"
          >
            Manage Question Bank
          </Link>
          <Link
            to="/admin/assessments"
            className="px-3.5 py-2 rounded-lg bg-primary text-on-primary text-xs font-semibold hover:bg-primary-hover transition-colors"
          >
            + New Assessment
          </Link>
        </div>
      </div>

      {loading ? (
        <div className="text-sm text-on-surface-secondary">Loading platform metrics...</div>
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Total Students" value={stats.totalStudents ?? 0} />
            <StatCard label="Total Attempts" value={stats.totalAttempts ?? 0} />
            <StatCard label="Published Assessments" value={stats.totalAssessments ?? 0} />
            <StatCard label="Active Skills" value={stats.totalSkills ?? 0} />
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display font-semibold text-lg text-on-surface">
                Recent Assessment Activity
              </h2>
              <Link to="/admin/reports" className="text-xs text-primary hover:underline">
                View all reports →
              </Link>
            </div>
            <DataTable
              columns={attemptColumns}
              rows={recentAttempts}
              emptyMessage="No recent assessment attempts recorded."
            />
          </div>
        </div>
      )}
    </AdminShell>
  );
}
