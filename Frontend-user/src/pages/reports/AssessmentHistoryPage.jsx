import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AppShell from '../../components/layout/AppShell.jsx';
import Card from '../../components/common/Card.jsx';
import Badge from '../../components/common/Badge.jsx';
import Button from '../../components/common/Button.jsx';
import Spinner from '../../components/common/Spinner.jsx';
import { getHistory } from '../../services/report.service.js';

export default function AssessmentHistoryPage() {
  const [data, setData] = useState({ attempts: [], total: 0, pages: 1 });
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getHistory(page, 10)
      .then((res) => setData(res.data || { attempts: [], total: 0, pages: 1 }))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [page]);

  return (
    <AppShell>
      <div className="mb-8">
        <h1 className="font-grotesk font-bold text-3xl text-on-surface mb-2">
          Assessment History
        </h1>
        <p className="text-on-surface-secondary">All your past assessment attempts.</p>
      </div>
      <Card>
        {loading ? (
          <div className="flex justify-center py-16">
            <Spinner size="lg" />
          </div>
        ) : data.attempts.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-on-surface-secondary mb-4">No assessments taken yet.</p>
            <Link
              to="/assessments"
              className="bg-primary text-on-primary font-semibold text-sm px-5 py-2.5 rounded-lg hover:bg-primary-hover transition-colors inline-block"
            >
              Start Now →
            </Link>
          </div>
        ) : (
          <>
            <div className="space-y-3">
              {data.attempts.map((a) => (
                <div
                  key={a._id}
                  className="flex items-center justify-between p-4 bg-background rounded-lg border border-outline hover:border-outline/60 transition-colors"
                >
                  <div>
                    <p className="font-inter font-medium text-on-surface">
                      {a.assessmentId?.title || 'Assessment'}
                    </p>
                    <p className="text-on-surface-secondary text-sm">
                      {new Date(a.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-grotesk font-bold text-xl text-on-surface">
                      {a.percentage}%
                    </span>
                    <Badge variant={a.passed ? 'success' : 'danger'}>
                      {a.passed ? 'Passed' : 'Failed'}
                    </Badge>
                    <Link to={`/reports/${a._id}`} className="text-primary text-sm hover:underline">
                      Report →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
            {data.pages > 1 && (
              <div className="flex justify-center gap-2 mt-6">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setPage((p) => p - 1)}
                  disabled={page === 1}
                >
                  ← Prev
                </Button>
                <span className="text-on-surface-secondary text-sm py-1.5 px-3">
                  {page} / {data.pages}
                </span>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setPage((p) => p + 1)}
                  disabled={page === data.pages}
                >
                  Next →
                </Button>
              </div>
            )}
          </>
        )}
      </Card>
    </AppShell>
  );
}
