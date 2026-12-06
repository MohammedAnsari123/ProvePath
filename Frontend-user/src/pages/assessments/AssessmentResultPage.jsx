import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import AppShell from '../../components/layout/AppShell.jsx';
import Card from '../../components/common/Card.jsx';
import Badge from '../../components/common/Badge.jsx';
import Spinner from '../../components/common/Spinner.jsx';
import { getResult } from '../../services/report.service.js';

export default function AssessmentResultPage() {
  const { attemptId } = useParams();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getResult(attemptId)
      .then((res) => setResult(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [attemptId]);

  if (loading) {
    return (
      <AppShell>
        <div className="flex justify-center py-16">
          <Spinner size="lg" />
        </div>
      </AppShell>
    );
  }
  if (!result) {
    return (
      <AppShell>
        <div className="text-center py-16 text-on-surface-secondary">Result not found.</div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">{result.passed ? '🎉' : '📚'}</div>
          <h1 className="font-grotesk font-bold text-4xl text-on-surface mb-2">
            {result.passed ? 'Assessment Passed!' : 'Keep Practicing!'}
          </h1>
          <p className="text-on-surface-secondary">{result.assessmentId?.title}</p>
        </div>

        <Card className="mb-6 text-center">
          <div className="font-grotesk font-bold text-7xl text-primary mb-2">
            {result.percentage}%
          </div>
          <div className="text-on-surface-secondary mb-4 font-inter">
            {result.totalScore} / {result.maxScore} marks
          </div>
          <Badge variant={result.passed ? 'success' : 'danger'} className="text-base px-4 py-1.5">
            {result.passed ? '✓ Passed' : '✗ Failed'}
          </Badge>
        </Card>

        <Card className="mb-6">
          <h2 className="font-grotesk font-semibold text-lg text-on-surface mb-4">
            Topic Breakdown
          </h2>
          <div className="space-y-3">
            {(result.topicBreakdown || []).map((tb, idx) => (
              <div key={tb.topicId?._id || tb.topicId || idx} className="flex items-center justify-between">
                <span className="text-on-surface-secondary text-sm font-inter">
                  {tb.topicId?.name || tb.topicId}
                </span>
                <div className="flex items-center gap-3">
                  <div className="w-32 bg-background rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: `${tb.percentage}%` }} />
                  </div>
                  <span
                    className={`text-sm font-mono font-bold ${tb.percentage >= 60 ? 'text-primary' : 'text-red-400'}`}
                  >
                    {tb.percentage}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div className="flex gap-4">
          <Link
            to={`/reports/${attemptId}`}
            className="flex-1 text-center bg-surface border border-outline text-on-surface font-grotesk font-semibold py-3 rounded-xl hover:bg-[#1f2d26] transition-colors"
          >
            View Detailed Report
          </Link>
          <Link
            to="/assessments"
            className="flex-1 text-center bg-primary text-on-primary font-grotesk font-semibold py-3 rounded-xl hover:bg-primary-hover transition-colors"
          >
            Take Another →
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
