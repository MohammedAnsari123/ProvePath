import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AppShell from '../../components/layout/AppShell.jsx';
import Badge from '../../components/common/Badge.jsx';
import Card from '../../components/common/Card.jsx';
import Spinner from '../../components/common/Spinner.jsx';
import { getSkillGaps } from '../../services/improvement.service.js';

export default function ImprovementPage() {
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
        <h1 className="font-grotesk font-bold text-3xl text-on-surface mb-2">
          AI Improvement Center
        </h1>
        <p className="text-on-surface-secondary">
          Understand your weaknesses, follow personalized recommendations, and practice weak topics.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <Link to="/skill-gaps" className="block">
            <div className="text-2xl mb-2">🎯</div>
            <h3 className="font-grotesk font-semibold text-on-surface mb-1">Skill Gap Analysis</h3>
            <p className="text-xs text-on-surface-secondary">
              Inspect topic-level proficiency and priority gaps
            </p>
          </Link>
        </Card>
        <Card>
          <Link to="/roadmap" className="block">
            <div className="text-2xl mb-2">🗺️</div>
            <h3 className="font-grotesk font-semibold text-on-surface mb-1">Learning Roadmap</h3>
            <p className="text-xs text-on-surface-secondary">
              Step-by-step plan tailored to your recent attempts
            </p>
          </Link>
        </Card>
        <Card>
          <Link to="/practice" className="block">
            <div className="text-2xl mb-2">⚡</div>
            <h3 className="font-grotesk font-semibold text-on-surface mb-1">Practice Center</h3>
            <p className="text-xs text-on-surface-secondary">
              Drill weak topics with instant feedback
            </p>
          </Link>
        </Card>
      </div>

      <Card>
        <h2 className="font-grotesk font-semibold text-lg text-on-surface mb-4">
          Priority Improvement Areas
        </h2>
        {loading ? (
          <div className="flex justify-center py-8">
            <Spinner />
          </div>
        ) : gaps.length === 0 ? (
          <p className="text-on-surface-secondary text-sm">
            No weak topics detected yet. Take an assessment to generate personalized AI insights.
          </p>
        ) : (
          <div className="space-y-3">
            {gaps.map((g) => (
              <div
                key={g.topic._id}
                className="flex items-center justify-between p-4 bg-background rounded-lg border border-outline"
              >
                <div>
                  <div className="font-inter font-medium text-on-surface">{g.topic.name}</div>
                  <div className="text-xs text-on-surface-secondary">
                    Average score: {g.averageScore}%
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="warning">Needs Focus</Badge>
                  <Link
                    to={`/practice/${g.topic._id}`}
                    className="text-primary text-sm hover:underline"
                  >
                    Practice →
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
