import { useEffect, useState } from 'react';
import AdminShell from '../../components/layout/AdminShell.jsx';
import DataTable from '../../components/common/DataTable.jsx';
import Badge from '../../components/common/Badge.jsx';
import { getSkills, createSkill } from '../../services/admin.service.js';

export default function SkillsPage() {
  const [skills, setSkills] = useState([]);
  const [form, setForm] = useState({ name: '', slug: '', description: '' });
  const [saving, setSaving] = useState(false);

  async function load() {
    const res = await getSkills();
    setSkills(res.data || []);
  }

  useEffect(() => {
    load().catch(console.error);
  }, []);

  async function handleCreate(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await createSkill(form);
      setForm({ name: '', slug: '', description: '' });
      await load();
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  }

  const columns = [
    { key: 'name', label: 'Skill' },
    { key: 'slug', label: 'Slug' },
    {
      key: 'status',
      label: 'Status',
      render: (row) => (
        <Badge variant={row.status === 'active' ? 'success' : 'default'}>{row.status}</Badge>
      ),
    },
  ];

  return (
    <AdminShell>
      <h1 className="font-grotesk font-bold text-3xl text-on-surface mb-6">Skills</h1>
      <form
        onSubmit={handleCreate}
        className="bg-surface border border-outline rounded-xl p-6 mb-6 grid grid-cols-1 md:grid-cols-4 gap-4 items-end"
      >
        <div>
          <label className="text-xs text-on-surface-secondary block mb-1">Name</label>
          <input
            required
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            className="w-full bg-background border border-outline rounded-lg px-3 py-2 text-sm text-on-surface"
            placeholder="JavaScript"
          />
        </div>
        <div>
          <label className="text-xs text-on-surface-secondary block mb-1">Slug</label>
          <input
            required
            value={form.slug}
            onChange={(e) => setForm((p) => ({ ...p, slug: e.target.value }))}
            className="w-full bg-background border border-outline rounded-lg px-3 py-2 text-sm text-on-surface"
            placeholder="javascript"
          />
        </div>
        <div>
          <label className="text-xs text-on-surface-secondary block mb-1">Description</label>
          <input
            value={form.description}
            onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
            className="w-full bg-background border border-outline rounded-lg px-3 py-2 text-sm text-on-surface"
            placeholder="Core JS fundamentals"
          />
        </div>
        <button
          type="submit"
          disabled={saving}
          className="bg-primary text-on-primary font-semibold text-sm py-2 px-4 rounded-lg hover:bg-primary-hover"
        >
          {saving ? 'Adding...' : '+ Add Skill'}
        </button>
      </form>
      <DataTable columns={columns} rows={skills} emptyMessage="No skills configured." />
    </AdminShell>
  );
}
