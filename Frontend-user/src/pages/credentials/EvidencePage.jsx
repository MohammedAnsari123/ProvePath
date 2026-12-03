import { useEffect, useState } from 'react';
import AppShell from '../../components/layout/AppShell.jsx';
import Button from '../../components/common/Button.jsx';
import Card from '../../components/common/Card.jsx';
import Input from '../../components/common/Input.jsx';
import Spinner from '../../components/common/Spinner.jsx';
import { addEvidence, deleteEvidence, getEvidences } from '../../services/credential.service.js';

export default function EvidencePage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ type: 'project', title: '', description: '', url: '' });

  async function load() {
    const res = await getEvidences();
    setItems(res.data || []);
  }

  useEffect(() => {
    load()
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await addEvidence(form);
      setForm({ type: 'project', title: '', description: '', url: '' });
      await load();
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    await deleteEvidence(id);
    await load();
  }

  return (
    <AppShell>
      <div className="mb-8">
        <h1 className="font-grotesk font-bold text-3xl text-on-surface mb-2">Project Evidence</h1>
        <p className="text-on-surface-secondary">
          Attach GitHub repositories, live demos, and certifications to back up your skill profile.
        </p>
      </div>

      <Card className="mb-8">
        <h2 className="font-grotesk font-semibold text-lg text-on-surface mb-4">Add Evidence</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Title"
              required
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              placeholder="E-Commerce REST API"
            />
            <div className="flex flex-col gap-1">
              <label className="text-sm font-inter font-medium text-on-surface-secondary">
                Type
              </label>
              <select
                value={form.type}
                onChange={(e) => setForm((p) => ({ ...p, type: e.target.value }))}
                className="w-full bg-surface border border-outline rounded-lg px-4 py-2.5 text-sm text-on-surface"
              >
                <option value="project">Project</option>
                <option value="certification">Certification</option>
                <option value="link">Portfolio / Link</option>
              </select>
            </div>
          </div>
          <Input
            label="GitHub / Live URL"
            value={form.url}
            onChange={(e) => setForm((p) => ({ ...p, url: e.target.value }))}
            placeholder="https://github.com/username/project"
          />
          <Input
            label="Description"
            value={form.description}
            onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
            placeholder="Built with Node.js, Express, and MongoDB"
          />
          <Button type="submit" loading={saving}>
            + Add Evidence
          </Button>
        </form>
      </Card>

      <Card>
        <h2 className="font-grotesk font-semibold text-lg text-on-surface mb-4">Saved Evidence</h2>
        {loading ? (
          <div className="flex justify-center py-8">
            <Spinner />
          </div>
        ) : items.length === 0 ? (
          <p className="text-on-surface-secondary text-sm">No project evidence added yet.</p>
        ) : (
          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={item._id}
                className="flex items-center justify-between p-4 bg-background rounded-lg border border-outline"
              >
                <div>
                  <div className="font-medium text-on-surface">{item.title}</div>
                  {item.description && (
                    <div className="text-xs text-on-surface-secondary">{item.description}</div>
                  )}
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-primary hover:underline"
                    >
                      {item.url}
                    </a>
                  )}
                </div>
                <button
                  onClick={() => handleDelete(item._id)}
                  className="text-xs text-red-400 hover:underline"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </Card>
    </AppShell>
  );
}
