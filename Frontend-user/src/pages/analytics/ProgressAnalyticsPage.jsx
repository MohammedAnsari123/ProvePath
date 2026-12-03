import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AppShell from '../../components/layout/AppShell.jsx';
import Badge from '../../components/common/Badge.jsx';
import Card from '../../components/common/Card.jsx';
import Spinner from '../../components/common/Spinner.jsx';
import { getProgress } from '../../services/improvement.service.js';

export default function ProgressAnalyticsPage() {
  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProgress()
      .then((res) => setAttempts(res.data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const avgScore =
    attempts.length > 0
      ? Math.round(attempts.reduce((s, a) => s + (a.percentage || 0), 0) / attempts.length)
      : 0;
  const bestScore =
    attempts.length > 0 ? Math.max(...attempts.map((a) => a.percentage || 0)) : 0;

  return (
    <AppShell>
      <div className="mb-8">
        <h1 className="font-grotesk font-bold text-3xl text-on-surface mb-2">
          Progress Analytics
        </h1>
        <p className="text-on-surface-secondary">
          Track your score trends and improvement across assessments.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <div className="text-xs text-on-surface-secondary mb-1">Evaluated Attempts</div>
          <div className="font-grotesk font-bold text-3xl text-on-surface">{attempts.length}</div>
        </Card>
        <Card>
          <div className="text-xs text-on-surface-secondary mb-1">Average Score</div>
          <div className="font-grotesk font-bold text-3xl text-primary">{avgScore}%</div>
        </Card>
        <Card>
          <div className="text-xs text-on-surface-secondary mb-1">Best Score</div>
          <div className="font-grotesk font-bold text-3xl text-on-surface">{bestScore}%</div>
        </Card>
      </div>

      <Card>
        <h2 className="font-grotesk font-semibold text-lg text-on-surface mb-4">Score History</h2>
        {loading ? (
          <div className="flex justify-center py-8">
            <Spinner />
          </div>
        ) : attempts.length === 0 ? (
          <p className="text-on-surface-secondary text-sm">
            No evaluated attempts yet.{' '}
            <Link to="/assessments" className="text-primary hover:underline">
              Take an assessment →
            </Link>
          </p>
        ) : (
          <div className="space-y-3">
            {attempts.map((a) => (
              <div
                key={a._id}
                className="flex items-center justify-between p-4 bg-background rounded-lg border border-outline"
              >
                <div>
                  <div className="font-inter font-medium text-on-surface">
                    {a.assessmentId?.title || 'Assessment'}
                  </div>
                  <div className="text-xs text-on-surface-secondary">
                    {new Date(a.createdAt).toLocaleDateString()}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono font-bold text-on-surface">{a.percentage}%</span>
                  <Badge variant={a.passed ? 'success' : 'danger'}>
                    {a.passed ? 'Passed' : 'Failed'}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </AppShell>
  );
}
