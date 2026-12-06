import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AppShell from '../../components/layout/AppShell.jsx';
import Card from '../../components/common/Card.jsx';
import Spinner from '../../components/common/Spinner.jsx';
import { getSkills, getTopicsBySkill } from '../../services/assessment.service.js';

export default function PracticeCenterPage() {
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getSkills()
      .then(async (res) => {
        const skills = res.data || [];
        if (skills.length > 0) {
          const tRes = await getTopicsBySkill(skills[0]._id);
          setTopics(tRes.data || []);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <AppShell>
      <div className="mb-8">
        <h1 className="font-grotesk font-bold text-3xl text-on-surface mb-2">Practice Center</h1>
        <p className="text-on-surface-secondary">
          Choose a topic to practice questions with immediate feedback and explanations.
        </p>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <Spinner size="lg" />
        </div>
      ) : topics.length === 0 ? (
        <Card className="text-center py-12 text-on-surface-secondary">
          No practice topics available yet.
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {topics.map((t) => (
            <Card key={t._id} className="hover:border-primary/40 transition-colors">
              <h3 className="font-grotesk font-semibold text-lg text-on-surface mb-2">{t.name}</h3>
              <p className="text-on-surface-secondary text-sm mb-4">
                {t.description || 'Practice core concepts and execution behavior.'}
              </p>
              <Link
                to={`/practice/${t._id}`}
                className="inline-block bg-primary text-on-primary font-semibold text-sm px-4 py-2 rounded-lg hover:bg-primary-hover transition-colors"
              >
                Practice Topic →
              </Link>
            </Card>
          ))}
        </div>
      )}
    </AppShell>
  );
}
