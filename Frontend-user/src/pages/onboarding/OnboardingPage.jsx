import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../../components/common/Input.jsx';
import Button from '../../components/common/Button.jsx';
import ErrorMessage from '../../components/common/ErrorMessage.jsx';
import { updateOnboarding } from '../../services/user.service.js';
import { getApiErrorMessage } from '../../services/apiClient.js';
import useAuthStore from '../../store/authStore.js';
import useAuth from '../../hooks/useAuth.js';

const courses = [
  'Computer Engineering',
  'Computer Science',
  'Information Technology',
  'Electronics and Computer Science',
  'Artificial Intelligence and Data Science',
  'Other',
];

export default function OnboardingPage() {
  useAuth();
  const { completeOnboarding } = useAuthStore();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    college: '',
    course: '',
    currentYear: '',
    graduationYear: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await updateOnboarding({
        ...form,
        currentYear: +form.currentYear,
        graduationYear: +form.graduationYear,
      });
      completeOnboarding();
      navigate('/dashboard');
    } catch (err) {
      setError(getApiErrorMessage(err, 'Failed to save. Please try again.'));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <span className="font-grotesk font-bold text-2xl text-on-surface">
            Prove<span className="text-primary">Path</span>
          </span>
          <h1 className="font-grotesk font-bold text-3xl text-on-surface mt-6 mb-2">
            Set up your profile
          </h1>
          <p className="text-on-surface-secondary text-sm">
            Tell us about your education. This helps us personalize your experience.
          </p>
        </div>
        <div className="bg-surface border border-outline rounded-2xl p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="College / University"
              name="college"
              value={form.college}
              onChange={handleChange}
              placeholder="e.g. MIT College of Engineering"
              required
            />
            <div className="flex flex-col gap-1">
              <label className="text-sm font-inter font-medium text-on-surface-secondary">
                Course / Branch
              </label>
              <select
                name="course"
                value={form.course}
                onChange={handleChange}
                required
                className="w-full bg-surface border border-outline rounded-lg px-4 py-2.5 text-on-surface font-inter text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
              >
                <option value="">Select your course</option>
                {courses.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-sm font-inter font-medium text-on-surface-secondary">
                  Current Year
                </label>
                <select
                  name="currentYear"
                  value={form.currentYear}
                  onChange={handleChange}
                  required
                  className="w-full bg-surface border border-outline rounded-lg px-4 py-2.5 text-on-surface font-inter text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                >
                  <option value="">Year</option>
                  {[1, 2, 3, 4].map((y) => (
                    <option key={y} value={y}>
                      Year {y}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-sm font-inter font-medium text-on-surface-secondary">
                  Graduation Year
                </label>
                <select
                  name="graduationYear"
                  value={form.graduationYear}
                  onChange={handleChange}
                  required
                  className="w-full bg-surface border border-outline rounded-lg px-4 py-2.5 text-on-surface font-inter text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                >
                  <option value="">Year</option>
                  {[2025, 2026, 2027, 2028, 2029].map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <ErrorMessage message={error} />
            <Button type="submit" loading={loading} className="w-full">
              Continue to Dashboard →
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
