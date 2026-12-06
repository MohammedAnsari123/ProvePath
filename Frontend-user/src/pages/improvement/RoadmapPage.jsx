import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AppShell from '../../components/layout/AppShell.jsx';
import Card from '../../components/common/Card.jsx';
import Spinner from '../../components/common/Spinner.jsx';
import { getLearningRoadmap } from '../../services/improvement.service.js';

export default function RoadmapPage() {
  const [data, setData] = useState({ roadmap: [], aiSuggestions: null, message: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getLearningRoadmap()
      .then((res) => setData(res.data || { roadmap: [] }))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <AppShell>
      <div className="mb-8">
        <h1 className="font-grotesk font-bold text-3xl text-on-surface mb-2">
          Personalized Learning Roadmap
        </h1>
        <p className="text-on-surface-secondary">
          Prioritized milestones generated from your assessment performance.
        </p>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <Spinner size="lg" />
        </div>
      ) : data.roadmap?.length === 0 ? (
        <Card className="text-center py-12">
          <p className="text-on-surface-secondary mb-4">
            {data.message || 'Complete an assessment to generate your personalized roadmap.'}
          </p>
          <Link to="/assessments" className="text-primary hover:underline text-sm">
            Browse Assessments →
          </Link>
        </Card>
      ) : (
        <div className="space-y-4">
          {data.roadmap.map((item, idx) => (
            <Card key={item.topic._id}>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-mono text-primary">MILESTONE {idx + 1}</span>
                  <h3 className="font-grotesk font-semibold text-lg text-on-surface">
                    {item.topic.name}
                  </h3>
                  <p className="text-xs text-on-surface-secondary mt-1">
                    Current proficiency: {item.averageScore}% • Target: 80%+
                  </p>
                </div>
                <Link
                  to={`/practice/${item.topic._id}`}
                  className="bg-primary text-on-primary font-semibold text-sm px-4 py-2 rounded-lg hover:bg-primary-hover transition-colors"
                >
                  Start Practice →
                </Link>
              </div>
            </Card>
          ))}
        </div>
      )}
    </AppShell>
  );
}
