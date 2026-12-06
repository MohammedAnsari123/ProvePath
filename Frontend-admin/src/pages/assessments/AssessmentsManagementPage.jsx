import { useEffect, useState } from 'react';
import AdminShell from '../../components/layout/AdminShell.jsx';
import DataTable from '../../components/common/DataTable.jsx';
import Badge from '../../components/common/Badge.jsx';
import { getSkills, getAssessmentsBySkill, createAssessment } from '../../services/admin.service.js';

export default function AssessmentsManagementPage() {
  const [skills, setSkills] = useState([]);
  const [selectedSkillId, setSelectedSkillId] = useState('');
  const [assessments, setAssessments] = useState([]);
  const [form, setForm] = useState({
    title: '',
    description: '',
    difficulty: 'beginner',
    durationMinutes: 30,
    passingPercentage: 60,
    isPublished: true,
  });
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

  async function loadAssessments(skillId) {
    if (!skillId) return;
    const res = await getAssessmentsBySkill(skillId);
    setAssessments(res.data || []);
  }

  useEffect(() => {
    loadAssessments(selectedSkillId).catch(console.error);
  }, [selectedSkillId]);

  async function handleCreate(e) {
    e.preventDefault();
    if (!selectedSkillId) return;
    setSaving(true);
    try {
      await createAssessment({
        ...form,
        skillId: selectedSkillId,
        durationMinutes: +form.durationMinutes,
        passingPercentage: +form.passingPercentage,
        questionIds: [],
      });
      setForm({
        title: '',
        description: '',
        difficulty: 'beginner',
        durationMinutes: 30,
        passingPercentage: 60,
        isPublished: true,
      });
      await loadAssessments(selectedSkillId);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  }

  const columns = [
    { key: 'title', label: 'Title' },
    { key: 'difficulty', label: 'Difficulty', render: (r) => <Badge>{r.difficulty}</Badge> },
    { key: 'durationMinutes', label: 'Duration', render: (r) => `${r.durationMinutes} min` },
    { key: 'passingPercentage', label: 'Pass %', render: (r) => `${r.passingPercentage}%` },
    {
      key: 'isPublished',
      label: 'Published',
      render: (r) => (
        <Badge variant={r.isPublished ? 'success' : 'warning'}>
          {r.isPublished ? 'Live' : 'Draft'}
        </Badge>
      ),
    },
  ];

  return (
    <AdminShell>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-grotesk font-bold text-3xl text-on-surface">Assessments</h1>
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
        className="bg-surface border border-outline rounded-xl p-6 mb-6 grid grid-cols-1 md:grid-cols-5 gap-4 items-end"
      >
        <div className="md:col-span-2">
          <label className="text-xs text-on-surface-secondary block mb-1">Title</label>
          <input
            required
            value={form.title}
            onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
            className="w-full bg-background border border-outline rounded-lg px-3 py-2 text-sm text-on-surface"
            placeholder="JavaScript Core Assessment"
          />
        </div>
        <div>
          <label className="text-xs text-on-surface-secondary block mb-1">Difficulty</label>
          <select
            value={form.difficulty}
            onChange={(e) => setForm((p) => ({ ...p, difficulty: e.target.value }))}
            className="w-full bg-background border border-outline rounded-lg px-3 py-2 text-sm text-on-surface"
          >
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>
        <div>
          <label className="text-xs text-on-surface-secondary block mb-1">Duration (min)</label>
          <input
            type="number"
            min={5}
            max={180}
            value={form.durationMinutes}
            onChange={(e) => setForm((p) => ({ ...p, durationMinutes: e.target.value }))}
            className="w-full bg-background border border-outline rounded-lg px-3 py-2 text-sm text-on-surface"
          />
        </div>
        <button
          type="submit"
          disabled={saving || !selectedSkillId}
          className="bg-primary text-on-primary font-semibold text-sm py-2 px-4 rounded-lg hover:bg-primary-hover disabled:opacity-50"
        >
          {saving ? 'Creating...' : '+ Create'}
        </button>
      </form>

      <DataTable columns={columns} rows={assessments} emptyMessage="No assessments found." />
    </AdminShell>
  );
}
