import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AppShell from '../../components/layout/AppShell.jsx';
import Card from '../../components/common/Card.jsx';
import Badge from '../../components/common/Badge.jsx';
import Spinner from '../../components/common/Spinner.jsx';
import useAuth from '../../hooks/useAuth.js';
import { getHistory } from '../../services/report.service.js';

export default function DashboardPage() {
  const { user } = useAuth();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getHistory(1, 5)
      .then((res) => setHistory(res.data?.attempts || []))
      .catch(() => setHistory([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <AppShell>
      <div className="mb-8">
        <h1 className="font-grotesk font-bold text-3xl text-on-surface mb-1">
          Welcome back, {user?.name?.split(' ')[0] || 'Student'} 👋
        </h1>
        <p className="text-on-surface-secondary">Track your progress and keep improving.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="border-primary/20 hover:border-primary/40 transition-colors cursor-pointer">
          <Link to="/assessments" className="block">
            <div className="text-3xl mb-3">🎯</div>
            <h3 className="font-grotesk font-semibold text-on-surface mb-1">Take Assessment</h3>
            <p className="text-on-surface-secondary text-sm">Test your JavaScript skills now</p>
          </Link>
        </Card>
        <Card>
          <Link to="/analytics/history" className="block">
            <div className="text-3xl mb-3">📈</div>
            <h3 className="font-grotesk font-semibold text-on-surface mb-1">View Progress</h3>
            <p className="text-on-surface-secondary text-sm">See your assessment history</p>
          </Link>
        </Card>
        <Card>
          <Link to="/profile" className="block">
            <div className="text-3xl mb-3">👤</div>
            <h3 className="font-grotesk font-semibold text-on-surface mb-1">Student Profile</h3>
            <p className="text-on-surface-secondary text-sm">Manage your academic details</p>
          </Link>
        </Card>
      </div>

      <Card>
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-grotesk font-semibold text-xl text-on-surface">Recent Assessments</h2>
          <Link to="/analytics/history" className="text-primary text-sm hover:underline">
            View all
          </Link>
        </div>
        {loading ? (
          <div className="flex justify-center py-8">
            <Spinner />
          </div>
        ) : history.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-on-surface-secondary mb-4">No assessments taken yet.</p>
            <Link
              to="/assessments"
              className="bg-primary text-[#101513] font-semibold text-sm px-5 py-2.5 rounded-lg hover:bg-[#1fa871] transition-colors inline-block"
            >
              Take Your First Assessment →
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {history.map((attempt) => (
              <div
                key={attempt._id}
                className="flex items-center justify-between p-4 bg-background rounded-lg border border-outline hover:border-outline/60 transition-colors"
              >
                <div>
                  <p className="font-inter font-medium text-on-surface">
                    {attempt.assessmentId?.title || 'Assessment'}
                  </p>
                  <p className="text-on-surface-secondary text-sm">
                    {new Date(attempt.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-grotesk font-bold text-lg text-on-surface">
                    {attempt.percentage}%
                  </span>
                  <Badge variant={attempt.passed ? 'success' : 'danger'}>
                    {attempt.passed ? 'Passed' : 'Failed'}
                  </Badge>
                  <Link
                    to={`/reports/${attempt._id}`}
                    className="text-primary text-sm hover:underline"
                  >
                    View →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </AppShell>
  );
}
