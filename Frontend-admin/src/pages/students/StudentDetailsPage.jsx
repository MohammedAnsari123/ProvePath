import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import AdminShell from '../../components/layout/AdminShell.jsx';
import DataTable from '../../components/common/DataTable.jsx';
import Badge from '../../components/common/Badge.jsx';
import { getStudentDetails } from '../../services/admin.service.js';

export default function StudentDetailsPage() {
  const { userId } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getStudentDetails(userId)
      .then((res) => setData(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [userId]);

  const columns = [
    {
      key: 'assessment',
      label: 'Assessment',
      render: (row) => row.assessmentId?.title || 'Assessment',
    },
    { key: 'percentage', label: 'Score', render: (row) => `${row.percentage}%` },
    {
      key: 'passed',
      label: 'Status',
      render: (row) => (
        <Badge variant={row.passed ? 'success' : 'danger'}>
          {row.passed ? 'Passed' : 'Failed'}
        </Badge>
      ),
    },
    {
      key: 'createdAt',
      label: 'Date',
      render: (row) => new Date(row.createdAt).toLocaleDateString(),
    },
  ];

  return (
    <AdminShell>
      <Link to="/students" className="text-primary text-sm hover:underline mb-4 inline-block">
        ← Back to Students
      </Link>
      {loading ? (
        <div className="text-on-surface-secondary">Loading...</div>
      ) : (
        <>
          <div className="bg-surface border border-outline rounded-xl p-6 mb-6">
            <h1 className="font-grotesk font-bold text-2xl text-on-surface">
              {data?.user?.name || 'Student'}
            </h1>
            <p className="text-on-surface-secondary text-sm">{data?.user?.email}</p>
          </div>
          <h2 className="font-grotesk font-semibold text-xl text-on-surface mb-4">
            Recent Attempts
          </h2>
          <DataTable
            columns={columns}
            rows={data?.attempts || []}
            emptyMessage="No evaluated attempts yet."
          />
        </>
      )}
    </AdminShell>
  );
}
