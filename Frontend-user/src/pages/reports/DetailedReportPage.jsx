import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import AppShell from '../../components/layout/AppShell.jsx';
import Card from '../../components/common/Card.jsx';
import Badge from '../../components/common/Badge.jsx';
import Spinner from '../../components/common/Spinner.jsx';
import { getDetailedReport } from '../../services/report.service.js';

export default function DetailedReportPage() {
  const { attemptId } = useParams();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDetailedReport(attemptId)
      .then((res) => setReport(res.data))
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
  if (!report) {
    return (
      <AppShell>
        <div className="text-center py-16 text-on-surface-secondary">Report not found.</div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-grotesk font-bold text-3xl text-on-surface mb-1">Detailed Report</h1>
          <p className="text-on-surface-secondary">{report.assessmentId?.title}</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-grotesk font-bold text-2xl text-primary">{report.percentage}%</span>
          <Badge variant={report.passed ? 'success' : 'danger'}>
            {report.passed ? 'Passed' : 'Failed'}
          </Badge>
        </div>
      </div>

      <Card className="mb-6">
        <h2 className="font-grotesk font-semibold text-lg text-on-surface mb-4">
          Topic Performance
        </h2>
        <div className="space-y-4">
          {(report.topicBreakdown || []).map((tb, idx) => (
            <div key={tb.topicId?._id || tb.topicId || idx}>
              <div className="flex justify-between mb-1">
                <span className="font-inter text-on-surface text-sm">
                  {tb.topicId?.name || tb.topicId}
                </span>
                <span
                  className={`font-mono text-sm font-bold ${tb.percentage >= 60 ? 'text-primary' : 'text-red-400'}`}
                >
                  {tb.percentage}%
                </span>
              </div>
              <div className="w-full bg-background rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${tb.percentage >= 60 ? 'bg-primary' : 'bg-red-500'}`}
                  style={{ width: `${tb.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <h2 className="font-grotesk font-semibold text-lg text-on-surface mb-4">Your Answers</h2>
        <div className="space-y-6">
          {(report.answers || []).map((a, i) => {
            const q = a.questionId;
            if (!q) return null;
            let displayAnswer = a.textResponse || a.codeResponse || a.answer || '';
            if (q.type === 'mcq' && a.selectedOptionId) {
              const matched = (q.options || []).find(
                (o) => String(o._id) === String(a.selectedOptionId)
              );
              displayAnswer = matched ? `${matched.label ? `${matched.label}. ` : ''}${matched.text}` : String(a.selectedOptionId);
            }
            return (
              <div key={i} className="border-b border-outline pb-6 last:border-0 last:pb-0">
                <div className="flex items-start justify-between mb-2">
                  <span className="text-on-surface-secondary text-xs font-inter uppercase">
                    {q.type?.replace('_', ' ')}
                  </span>
                  <Badge variant={a.isCorrect ? 'success' : 'danger'}>
                    {a.isCorrect ? '✓ Correct' : '✗ Incorrect'}
                  </Badge>
                </div>
                <p className="font-inter text-on-surface mb-3">{q.prompt}</p>
                {q.codeSnippet && (
                  <pre className="bg-background border border-outline rounded p-3 font-mono text-xs text-on-surface mb-3 overflow-x-auto">
                    {q.codeSnippet}
                  </pre>
                )}
                <div className="text-sm font-inter">
                  <span className="text-on-surface-secondary">Your answer: </span>
                  <span className="text-on-surface font-mono">{displayAnswer || '(no answer)'}</span>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      <div className="mt-6 flex gap-4">
        <Link
          to="/assessments"
          className="flex-1 text-center bg-primary text-on-primary font-grotesk font-semibold py-3 rounded-xl hover:bg-primary-hover transition-colors"
        >
          Take Another Assessment →
        </Link>
        <Link
          to="/analytics/history"
          className="flex-1 text-center bg-surface border border-outline text-on-surface font-grotesk font-semibold py-3 rounded-xl hover:bg-[#1f2d26] transition-colors"
        >
          View All Attempts
        </Link>
      </div>
    </AppShell>
  );
}
