import { useEffect, useState } from 'react';
import AdminShell from '../../components/layout/AdminShell.jsx';
import DataTable from '../../components/common/DataTable.jsx';
import Badge from '../../components/common/Badge.jsx';
import {
  getSkills,
  getTopicsBySkill,
  getQuestionsByTopic,
  createQuestion,
  deleteQuestion,
} from '../../services/admin.service.js';

export default function QuestionBankPage() {
  const [topics, setTopics] = useState([]);
  const [selectedTopicId, setSelectedTopicId] = useState('');
  const [questions, setQuestions] = useState([]);
  const [form, setForm] = useState({
    type: 'mcq',
    difficulty: 'easy',
    marks: 1,
    prompt: '',
    expectedOutput: '',
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getSkills()
      .then(async (res) => {
        const skills = res.data || [];
        if (skills.length > 0) {
          const tRes = await getTopicsBySkill(skills[0]._id);
          const tList = tRes.data || [];
          setTopics(tList);
          if (tList.length > 0) setSelectedTopicId(tList[0]._id);
        }
      })
      .catch(console.error);
  }, []);

  async function loadQuestions(topicId) {
    if (!topicId) return;
    const res = await getQuestionsByTopic(topicId);
    setQuestions(res.data || []);
  }

  useEffect(() => {
    loadQuestions(selectedTopicId).catch(console.error);
  }, [selectedTopicId]);

  async function handleCreate(e) {
    e.preventDefault();
    if (!selectedTopicId) return;
    setSaving(true);
    try {
      await createQuestion({ ...form, marks: +form.marks, topicId: selectedTopicId });
      setForm({ type: 'mcq', difficulty: 'easy', marks: 1, prompt: '', expectedOutput: '' });
      await loadQuestions(selectedTopicId);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this question?')) return;
    await deleteQuestion(id);
    await loadQuestions(selectedTopicId);
  }

  const columns = [
    { key: 'prompt', label: 'Prompt', render: (r) => <span className="line-clamp-2">{r.prompt}</span> },
    { key: 'type', label: 'Type', render: (r) => <Badge>{r.type}</Badge> },
    { key: 'difficulty', label: 'Difficulty', render: (r) => <span className="capitalize">{r.difficulty}</span> },
    { key: 'marks', label: 'Marks' },
    {
      key: 'actions',
      label: 'Actions',
      render: (r) => (
        <button onClick={() => handleDelete(r._id)} className="text-red-400 hover:underline text-xs">
          Delete
        </button>
      ),
    },
  ];

  return (
    <AdminShell>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-grotesk font-bold text-3xl text-on-surface">Question Bank</h1>
        <select
          value={selectedTopicId}
          onChange={(e) => setSelectedTopicId(e.target.value)}
          className="bg-surface border border-outline rounded-lg px-4 py-2 text-sm text-on-surface"
        >
          {topics.map((t) => (
            <option key={t._id} value={t._id}>
              {t.name}
            </option>
          ))}
        </select>
      </div>

      <form
        onSubmit={handleCreate}
        className="bg-surface border border-outline rounded-xl p-6 mb-6 space-y-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-xs text-on-surface-secondary block mb-1">Type</label>
            <select
              value={form.type}
              onChange={(e) => setForm((p) => ({ ...p, type: e.target.value }))}
              className="w-full bg-background border border-outline rounded-lg px-3 py-2 text-sm text-on-surface"
            >
              <option value="mcq">MCQ</option>
              <option value="output_prediction">Output Prediction</option>
              <option value="debugging">Debugging</option>
              <option value="coding">Coding</option>
            </select>
          </div>
          <div>
            <label className="text-xs text-on-surface-secondary block mb-1">Difficulty</label>
            <select
              value={form.difficulty}
              onChange={(e) => setForm((p) => ({ ...p, difficulty: e.target.value }))}
              className="w-full bg-background border border-outline rounded-lg px-3 py-2 text-sm text-on-surface"
            >
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>
          <div>
            <label className="text-xs text-on-surface-secondary block mb-1">Marks</label>
            <input
              type="number"
              min={1}
              max={10}
              value={form.marks}
              onChange={(e) => setForm((p) => ({ ...p, marks: e.target.value }))}
              className="w-full bg-background border border-outline rounded-lg px-3 py-2 text-sm text-on-surface"
            />
          </div>
        </div>
        <div>
          <label className="text-xs text-on-surface-secondary block mb-1">Question Prompt</label>
          <textarea
            required
            minLength={10}
            rows={2}
            value={form.prompt}
            onChange={(e) => setForm((p) => ({ ...p, prompt: e.target.value }))}
            className="w-full bg-background border border-outline rounded-lg px-3 py-2 text-sm text-on-surface"
            placeholder="Enter the question prompt..."
          />
        </div>
        <button
          type="submit"
          disabled={saving || !selectedTopicId}
          className="bg-primary text-on-primary font-semibold text-sm py-2 px-5 rounded-lg hover:bg-primary-hover disabled:opacity-50"
        >
          {saving ? 'Creating...' : '+ Add Question'}
        </button>
      </form>

      <DataTable columns={columns} rows={questions} emptyMessage="No questions for this topic." />
    </AdminShell>
  );
}
