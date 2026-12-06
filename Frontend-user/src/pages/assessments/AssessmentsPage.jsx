import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AppShell from '../../components/layout/AppShell.jsx';
import Card from '../../components/common/Card.jsx';
import Badge from '../../components/common/Badge.jsx';
import Spinner from '../../components/common/Spinner.jsx';
import { getAssessmentsBySkill } from '../../services/assessment.service.js';

const JAVASCRIPT_SKILL_ID = 'javascript';

export default function AssessmentsPage() {
  const [assessments, setAssessments] = useState([]);
  const [search, setSearch] = useState('');
  const [difficulty, setDifficulty] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getAssessmentsBySkill(JAVASCRIPT_SKILL_ID)
      .then((res) => setAssessments(res.data || []))
      .catch(() => setError('Failed to load assessments.'))
      .finally(() => setLoading(false));
  }, []);

  const difficultyVariant = { beginner: 'success', intermediate: 'warning', advanced: 'danger' };

  const filtered = assessments.filter((a) => {
    const matchesSearch =
      !search ||
      a.title?.toLowerCase().includes(search.toLowerCase()) ||
      a.description?.toLowerCase().includes(search.toLowerCase());
    const matchesDifficulty = difficulty === 'all' || a.difficulty === difficulty;
    return matchesSearch && matchesDifficulty;
  });

  return (
    <AppShell>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-grotesk font-bold text-3xl text-on-surface mb-2">
            Skills &amp; Assessments
          </h1>
          <p className="text-on-surface-secondary">
            Choose an assessment or{' '}
            <Link to="/skills/javascript" className="text-primary hover:underline">
              explore JavaScript skill details →
            </Link>
          </p>
        </div>
        <div className="flex gap-3">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search assessments..."
            className="bg-surface border border-outline rounded-lg px-4 py-2 text-sm text-on-surface"
          />
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="bg-surface border border-outline rounded-lg px-3 py-2 text-sm text-on-surface"
          >
            <option value="all">All Levels</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <Spinner size="lg" />
        </div>
      ) : error ? (
        <div className="text-center py-16 text-on-surface-secondary">{error}</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-on-surface-secondary text-lg mb-2">No matching assessments found.</p>
          <p className="text-on-surface-secondary text-sm">
            Try clearing your filters or check back soon!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((a) => (
            <Card key={a._id} className="hover:border-primary/40 transition-colors">
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-grotesk font-semibold text-xl text-on-surface">{a.title}</h3>
                <Badge variant={difficultyVariant[a.difficulty] || 'default'}>{a.difficulty}</Badge>
              </div>
              {a.description && (
                <p className="text-on-surface-secondary text-sm mb-4">{a.description}</p>
              )}
              <div className="flex items-center gap-4 text-on-surface-secondary text-sm mb-6">
                <span>⏱ {a.durationMinutes} min</span>
                <span>📝 {a.questionIds?.length || 0} questions</span>
                <span>🎯 Pass: {a.passingPercentage}%</span>
              </div>
              <Link
                to={`/assessments/${a._id}/instructions`}
                className="block w-full text-center bg-primary text-on-primary font-grotesk font-semibold py-2.5 rounded-lg hover:bg-primary-hover transition-colors"
              >
                Start Assessment →
              </Link>
            </Card>
          ))}
        </div>
      )}
    </AppShell>
  );
}
