import { useEffect, useState } from 'react';
import AdminShell from '../../components/layout/AdminShell.jsx';
import DataTable from '../../components/common/DataTable.jsx';
import { getSkills, getTopicsBySkill, createTopic } from '../../services/admin.service.js';

export default function TopicsPage() {
  const [skills, setSkills] = useState([]);
  const [selectedSkillId, setSelectedSkillId] = useState('');
  const [topics, setTopics] = useState([]);
  const [form, setForm] = useState({ name: '', slug: '', description: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getSkills()
      .then((res) => {
        const list = res.data || [];
        setSkills(list);
        if (list.length > 0) setSelectedSkillId(list[0]._id);
      })
      .catch(console.error);
  }, []);

  useEffect(() => {
    if (!selectedSkillId) return;
    getTopicsBySkill(selectedSkillId)
      .then((res) => setTopics(res.data || []))
      .catch(console.error);
  }, [selectedSkillId]);

  async function handleCreate(e) {
    e.preventDefault();
    if (!selectedSkillId) return;
    setSaving(true);
    try {
      await createTopic({ ...form, skillId: selectedSkillId });
      setForm({ name: '', slug: '', description: '' });
      const res = await getTopicsBySkill(selectedSkillId);
      setTopics(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  }

  const columns = [
    { key: 'name', label: 'Topic Name' },
    { key: 'slug', label: 'Slug' },
    { key: 'description', label: 'Description' },
  ];

  return (
    <AdminShell>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-grotesk font-bold text-3xl text-on-surface">Topics</h1>
        <select
          value={selectedSkillId}
          onChange={(e) => setSelectedSkillId(e.target.value)}
          className="bg-surface border border-outline rounded-lg px-4 py-2 text-sm text-on-surface"
        >
          {skills.map((s) => (
            <option key={s._id} value={s._id}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      <form
        onSubmit={handleCreate}
        className="bg-surface border border-outline rounded-xl p-6 mb-6 grid grid-cols-1 md:grid-cols-4 gap-4 items-end"
      >
        <div>
          <label className="text-xs text-on-surface-secondary block mb-1">Topic Name</label>
          <input
            required
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            className="w-full bg-background border border-outline rounded-lg px-3 py-2 text-sm text-on-surface"
            placeholder="Closures & Scope"
          />
        </div>
        <div>
          <label className="text-xs text-on-surface-secondary block mb-1">Slug</label>
          <input
            required
            value={form.slug}
            onChange={(e) => setForm((p) => ({ ...p, slug: e.target.value }))}
            className="w-full bg-background border border-outline rounded-lg px-3 py-2 text-sm text-on-surface"
            placeholder="closures-scope"
          />
        </div>
        <div>
          <label className="text-xs text-on-surface-secondary block mb-1">Description</label>
          <input
            value={form.description}
            onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
            className="w-full bg-background border border-outline rounded-lg px-3 py-2 text-sm text-on-surface"
            placeholder="Lexical scope and closures"
          />
        </div>
        <button
          type="submit"
          disabled={saving || !selectedSkillId}
          className="bg-primary text-on-primary font-semibold text-sm py-2 px-4 rounded-lg hover:bg-primary-hover disabled:opacity-50"
        >
          {saving ? 'Adding...' : '+ Add Topic'}
        </button>
      </form>

      <DataTable columns={columns} rows={topics} emptyMessage="No topics for this skill." />
    </AdminShell>
  );
}
