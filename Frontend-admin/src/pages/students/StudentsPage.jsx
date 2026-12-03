import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AdminShell from '../../components/layout/AdminShell.jsx';
import DataTable from '../../components/common/DataTable.jsx';
import { getStudents } from '../../services/admin.service.js';

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getStudents(1, 20, search)
      .then((res) => setStudents(res.data?.students || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [search]);

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    {
      key: 'createdAt',
      label: 'Joined',
      render: (row) => new Date(row.createdAt).toLocaleDateString(),
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (row) => (
        <Link to={`/admin/students/${row._id}`} className="text-primary hover:underline text-sm">
          View Details →
        </Link>
      ),
    },
  ];

  return (
    <AdminShell>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-grotesk font-bold text-3xl text-on-surface mb-1">Students</h1>
          <p className="text-on-surface-secondary text-sm">Registered student accounts</p>
        </div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name or email..."
          className="bg-surface border border-outline rounded-lg px-4 py-2 text-sm text-on-surface w-64"
        />
      </div>
      {loading ? (
        <div className="text-on-surface-secondary">Loading students...</div>
      ) : (
        <DataTable columns={columns} rows={students} emptyMessage="No students found." />
      )}
    </AdminShell>
  );
}
