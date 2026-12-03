import { useEffect, useState } from 'react';
import AdminShell from '../../components/layout/AdminShell.jsx';
import DataTable from '../../components/common/DataTable.jsx';
import Badge from '../../components/common/Badge.jsx';
import { getAllAttempts } from '../../services/admin.service.js';

export default function ReportsPage() {
  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllAttempts(1, 30)
      .then((res) => setAttempts(res.data?.attempts || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const columns = [
    { key: 'student', label: 'Student', render: (r) => r.userId?.name || r.userId?.email || '—' },
    { key: 'assessment', label: 'Assessment', render: (r) => r.assessmentId?.title || '—' },
    { key: 'percentage', label: 'Score', render: (r) => `${r.percentage ?? 0}%` },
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
      label: 'Date',
      render: (r) => new Date(r.createdAt).toLocaleString(),
    },
  ];

  return (
    <AdminShell>
      <div className="mb-6">
        <h1 className="font-grotesk font-bold text-3xl text-on-surface mb-1">
          Reports & Attempts
        </h1>
        <p className="text-on-surface-secondary text-sm">
          Recent student assessment attempts across the platform
        </p>
      </div>
      {loading ? (
        <div className="text-on-surface-secondary">Loading attempts...</div>
      ) : (
        <DataTable columns={columns} rows={attempts} emptyMessage="No attempts recorded yet." />
      )}
    </AdminShell>
  );
}
