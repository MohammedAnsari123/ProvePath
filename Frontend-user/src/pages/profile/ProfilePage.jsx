import { useEffect, useState } from 'react';
import AppShell from '../../components/layout/AppShell.jsx';
import Card from '../../components/common/Card.jsx';
import Input from '../../components/common/Input.jsx';
import Button from '../../components/common/Button.jsx';
import Spinner from '../../components/common/Spinner.jsx';
import ErrorMessage from '../../components/common/ErrorMessage.jsx';
import useAuth from '../../hooks/useAuth.js';
import { getProfile, updateProfile } from '../../services/user.service.js';
import { getApiErrorMessage } from '../../services/apiClient.js';

export default function ProfilePage() {
  const { user } = useAuth();
  const [form, setForm] = useState({
    name: '',
    college: '',
    course: '',
    currentYear: '',
    graduationYear: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    getProfile()
      .then((res) => {
        const { user: u, profile: p } = res.data;
        setForm({
          name: u.name || '',
          college: p?.college || '',
          course: p?.course || '',
          currentYear: p?.currentYear || '',
          graduationYear: p?.graduationYear || '',
        });
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');
    try {
      await updateProfile({
        ...form,
        currentYear: form.currentYear ? +form.currentYear : undefined,
        graduationYear: form.graduationYear ? +form.graduationYear : undefined,
      });
      setSuccess('Profile updated successfully!');
    } catch (err) {
      setError(getApiErrorMessage(err, 'Failed to update profile.'));
    } finally {
      setSaving(false);
    }
  }

  return (
    <AppShell>
      <div className="max-w-2xl mx-auto">
        <h1 className="font-grotesk font-bold text-3xl text-on-surface mb-8">My Profile</h1>
        <Card>
          {loading ? (
            <div className="flex justify-center py-8">
              <Spinner />
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <Input
                label="Full Name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your full name"
              />
              <div>
                <label className="text-sm font-inter font-medium text-on-surface-secondary mb-1 block">
                  Email
                </label>
                <input
                  disabled
                  value={user?.email || ''}
                  className="w-full bg-background border border-outline rounded-lg px-4 py-2.5 text-on-surface-secondary text-sm font-inter cursor-not-allowed"
                />
              </div>
              <Input
                label="College / University"
                name="college"
                value={form.college}
                onChange={handleChange}
                placeholder="Your college"
              />
              <Input
                label="Course"
                name="course"
                value={form.course}
                onChange={handleChange}
                placeholder="Your course"
              />
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Current Year"
                  name="currentYear"
                  type="number"
                  min={1}
                  max={5}
                  value={form.currentYear}
                  onChange={handleChange}
                />
                <Input
                  label="Graduation Year"
                  name="graduationYear"
                  type="number"
                  min={2024}
                  max={2035}
                  value={form.graduationYear}
                  onChange={handleChange}
                />
              </div>
              {error && <ErrorMessage message={error} />}
              {success && (
                <div className="bg-primary/10 border border-primary/20 rounded-lg px-4 py-3 text-primary text-sm font-inter">
                  {success}
                </div>
              )}
              <Button type="submit" loading={saving}>
                Save Changes
              </Button>
            </form>
          )}
        </Card>
      </div>
    </AppShell>
  );
}
