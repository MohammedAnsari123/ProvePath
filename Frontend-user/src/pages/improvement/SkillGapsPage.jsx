import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AppShell from '../../components/layout/AppShell.jsx';
import Card from '../../components/common/Card.jsx';
import Spinner from '../../components/common/Spinner.jsx';
import { getSkillGaps } from '../../services/improvement.service.js';

export default function SkillGapsPage() {
  const [gaps, setGaps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getSkillGaps()
      .then((res) => setGaps(res.data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <AppShell>
      <div className="mb-8">
        <h1 className="font-grotesk font-bold text-3xl text-on-surface mb-2">Skill Gap Analysis</h1>
        <p className="text-on-surface-secondary">
          Topics where your average assessment score is below 60%.
        </p>
      </div>

      <Card>
        {loading ? (
          <div className="flex justify-center py-12">
            <Spinner size="lg" />
          </div>
        ) : gaps.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-on-surface-secondary mb-4">No skill gaps identified yet.</p>
            <Link to="/assessments" className="text-primary hover:underline text-sm">
              Take an Assessment →
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {gaps.map((g, idx) => (
              <div key={g.topic._id} className="p-4 bg-background rounded-lg border border-outline">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-grotesk font-semibold text-on-surface">
                    #{idx + 1} {g.topic.name}
                  </span>
                  <span className="font-mono text-sm text-red-400 font-bold">
                    {g.averageScore}%
                  </span>
                </div>
                <div className="w-full bg-surface rounded-full h-2 mb-3">
                  <div
                    className="bg-red-500 h-2 rounded-full"
                    style={{ width: `${g.averageScore}%` }}
                  />
                </div>
                <Link
                  to={`/practice/${g.topic._id}`}
                  className="text-primary text-xs hover:underline"
                >
                  Practice {g.topic.name} →
                </Link>
              </div>
            ))}
          </div>
        )}
      </Card>
    </AppShell>
  );
}
