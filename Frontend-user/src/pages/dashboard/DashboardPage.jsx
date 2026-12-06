import { useEffect, useState } from 'react';
import { Award, ClipboardCheck, Flame, Target, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import AppShell from '../../components/layout/AppShell.jsx';
import Badge from '../../components/common/Badge.jsx';
import Card from '../../components/common/Card.jsx';
import Spinner from '../../components/common/Spinner.jsx';
import useAuth from '../../hooks/useAuth.js';
import { getMyCredentials } from '../../services/credential.service.js';
import { getSkillGaps } from '../../services/improvement.service.js';
import { getHistory } from '../../services/report.service.js';

export default function DashboardPage() {
  const { user } = useAuth();
  const [history, setHistory] = useState([]);
  const [gaps, setGaps] = useState([]);
  const [credentials, setCredentials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getHistory(1, 5).catch(() => ({ data: { attempts: [] } })),
      getSkillGaps().catch(() => ({ data: [] })),
      getMyCredentials().catch(() => ({ data: [] })),
    ])
      .then(([histRes, gapRes, credRes]) => {
        setHistory(histRes.data?.attempts || []);
        setGaps(gapRes.data || []);
        setCredentials(credRes.data || []);
      })
      .finally(() => setLoading(false));
  }, []);

  const evaluatedCount = history.length;
  const avgScore =
    evaluatedCount > 0
      ? Math.round(history.reduce((sum, a) => sum + (a.percentage || 0), 0) / evaluatedCount)
      : null;
  const passCount = history.filter((a) => a.passed).length;
  const passRate = evaluatedCount > 0 ? Math.round((passCount / evaluatedCount) * 100) : null;

  return (
    <AppShell>
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-muted mb-1">
            Career Readiness Workspace
          </p>
          <h1 className="font-display font-bold text-3xl text-on-surface">
            Welcome back, {user?.name?.split(' ')[0] || 'Student'}
          </h1>
          <p className="text-sm text-on-surface-secondary mt-1">
            Measure practical proficiency, close topic gaps, and build verifiable skill proof.
          </p>
        </div>
        <Link
          to="/assessments"
          className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary font-semibold text-sm px-5 py-2.5 rounded-lg hover:bg-primary-hover transition-colors whitespace-nowrap"
        >
          <ClipboardCheck className="w-4 h-4" />
          <span>Start New Assessment</span>
        </Link>
      </div>

      {/* KPI Bento Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card className="p-5">
          <div className="flex items-center justify-between text-xs text-on-surface-secondary mb-2">
            <span>Average Score</span>
            <TrendingUp className="w-4 h-4 text-primary" />
          </div>
          <div className="font-display font-bold text-3xl text-on-surface">
            {avgScore !== null ? `${avgScore}%` : '—'}
          </div>
          <p className="text-[11px] text-muted mt-1">
            {evaluatedCount > 0 ? `Across ${evaluatedCount} recent attempts` : 'No attempts yet'}
          </p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between text-xs text-on-surface-secondary mb-2">
            <span>Pass Rate</span>
            <Flame className="w-4 h-4 text-primary" />
          </div>
          <div className="font-display font-bold text-3xl text-on-surface">
            {passRate !== null ? `${passRate}%` : '—'}
          </div>
          <p className="text-[11px] text-muted mt-1">
            {passCount} passed of {evaluatedCount}
          </p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between text-xs text-on-surface-secondary mb-2">
            <span>Focus Topics</span>
            <Target className="w-4 h-4 text-warning" />
          </div>
          <div className="font-display font-bold text-3xl text-on-surface">{gaps.length}</div>
          <p className="text-[11px] text-muted mt-1">
            {gaps.length > 0 ? 'Topics below 60%' : 'All topics on track'}
          </p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between text-xs text-on-surface-secondary mb-2">
            <span>Verified Credentials</span>
            <Award className="w-4 h-4 text-primary" />
          </div>
          <div className="font-display font-bold text-3xl text-on-surface">
            {credentials.length}
          </div>
          <p className="text-[11px] text-muted mt-1">
            <Link to="/credentials" className="text-primary hover:underline">
              View credentials →
            </Link>
          </p>
        </Card>
      </div>

      {/* Main Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Assessment Activity */}
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display font-semibold text-lg text-on-surface">
              Recent Assessments
            </h2>
            <Link to="/history" className="text-primary text-xs font-medium hover:underline">
              View all history →
            </Link>
          </div>

          {loading ? (
            <div className="flex justify-center py-10">
              <Spinner />
            </div>
          ) : history.length === 0 ? (
            <div className="text-center py-10 border border-dashed border-outline rounded-lg">
              <p className="text-sm text-on-surface-secondary mb-3">
                You haven&apos;t completed any assessments yet.
              </p>
              <Link
                to="/assessments"
                className="inline-flex items-center gap-1.5 bg-primary text-on-primary font-semibold text-xs px-4 py-2 rounded-lg hover:bg-primary-hover transition-colors"
              >
                Take Your First Assessment →
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-outline">
              {history.map((attempt) => (
                <div
                  key={attempt._id}
                  className="py-3.5 flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="font-medium text-sm text-on-surface">
                      {attempt.assessmentId?.title || 'Assessment'}
                    </p>
                    <p className="text-xs text-muted">
                      {new Date(attempt.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-bold text-sm text-on-surface">
                      {attempt.percentage}%
                    </span>
                    <Badge variant={attempt.passed ? 'success' : 'danger'}>
                      {attempt.passed ? 'Passed' : 'Needs Review'}
                    </Badge>
                    <Link
                      to={`/reports/${attempt._id}`}
                      className="text-primary text-xs font-medium hover:underline"
                    >
                      Report →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Recommended Next Actions & Weak Areas */}
        <Card>
          <h2 className="font-display font-semibold text-lg text-on-surface mb-4">
            Recommended Next Steps
          </h2>
          {gaps.length > 0 ? (
            <div className="space-y-3 mb-6">
              {gaps.slice(0, 3).map((g) => (
                <Link
                  key={g.topic._id}
                  to={`/practice/${g.topic._id}`}
                  className="block p-3 rounded-lg bg-background-subtle border border-outline hover:border-primary/40 transition-colors"
                >
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-medium text-on-surface">{g.topic.name}</span>
                    <span className="font-mono text-warning font-semibold">{g.averageScore}%</span>
                  </div>
                  <span className="text-[11px] text-primary">Practice this topic →</span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-xs text-on-surface-secondary mb-5">
              Explore available skills or review your learning roadmap to keep progressing.
            </p>
          )}

          <div className="space-y-2 border-t border-outline pt-4">
            <Link
              to="/roadmap"
              className="block text-xs font-medium text-on-surface hover:text-primary py-1"
            >
              → Open Learning Roadmap
            </Link>
            <Link
              to="/practice"
              className="block text-xs font-medium text-on-surface hover:text-primary py-1"
            >
              → Go to Practice Center
            </Link>
            <Link
              to="/evidence"
              className="block text-xs font-medium text-on-surface hover:text-primary py-1"
            >
              → Add Project Evidence
            </Link>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
