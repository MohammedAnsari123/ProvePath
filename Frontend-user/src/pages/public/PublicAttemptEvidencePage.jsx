import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Badge from '../../components/common/Badge.jsx';
import Card from '../../components/common/Card.jsx';
import Spinner from '../../components/common/Spinner.jsx';
import { getPublicAttemptReport } from '../../services/credential.service.js';

export default function PublicAttemptEvidencePage() {
  const { username, attemptId } = useParams();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPublicAttemptReport(attemptId)
      .then((res) => setReport(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [attemptId]);

  return (
    <div className="min-h-screen bg-background text-on-surface px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <Link to={`/u/${username}`} className="text-primary text-sm hover:underline mb-6 inline-block">
          ← Back to @{username}
        </Link>
        {loading ? (
          <div className="flex justify-center py-16">
            <Spinner size="lg" />
          </div>
        ) : !report ? (
          <Card className="text-center py-12 text-on-surface-secondary">
            Public assessment evidence not found.
          </Card>
        ) : (
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h1 className="font-grotesk font-bold text-2xl text-on-surface">
                {report.assessmentId?.title || 'Verified Assessment'}
              </h1>
              <Badge variant={report.passed ? 'success' : 'danger'}>
                {report.passed ? 'Passed' : 'Not Passed'}
              </Badge>
            </div>
            <div className="font-grotesk font-bold text-5xl text-primary mb-2">
              {report.percentage}%
            </div>
            <p className="text-on-surface-secondary text-sm">
              Score: {report.totalScore} / {report.maxScore}
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
