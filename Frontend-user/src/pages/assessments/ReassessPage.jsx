import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import AppShell from '../../components/layout/AppShell.jsx';
import Card from '../../components/common/Card.jsx';
import Spinner from '../../components/common/Spinner.jsx';
import { getAssessmentsBySkill } from '../../services/assessment.service.js';
import { getProgress } from '../../services/improvement.service.js';

export default function ReassessPage() {
  const { skillSlug } = useParams();
  const [assessments, setAssessments] = useState([]);
  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getAssessmentsBySkill(skillSlug || 'javascript'), getProgress()])
      .then(([aRes, pRes]) => {
        setAssessments(aRes.data || []);
        setAttempts(pRes.data || []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [skillSlug]);

  const latest = attempts[0];

  return (
    <AppShell>
      <div className="max-w-2xl mx-auto">
        <h1 className="font-grotesk font-bold text-3xl text-on-surface mb-2">
          Reassess: {skillSlug}
        </h1>
        <p className="text-on-surface-secondary mb-8">
          Compare your readiness and start a fresh assessment attempt to prove your improvement.
        </p>

        {loading ? (
          <div className="flex justify-center py-12">
            <Spinner size="lg" />
          </div>
        ) : (
          <div className="space-y-6">
            <Card>
              <h2 className="font-grotesk font-semibold text-lg text-on-surface mb-2">
                Previous Benchmark
              </h2>
              {latest ? (
                <p className="text-on-surface-secondary text-sm">
                  Last score: <span className="font-mono font-bold text-primary">{latest.percentage}%</span>{' '}
                  on {new Date(latest.createdAt).toLocaleDateString()}
                </p>
              ) : (
                <p className="text-on-surface-secondary text-sm">No prior attempt recorded yet.</p>
              )}
            </Card>

            <Card>
              <h2 className="font-grotesk font-semibold text-lg text-on-surface mb-4">
                Available Reassessments
              </h2>
              {assessments.length === 0 ? (
                <p className="text-on-surface-secondary text-sm">No assessments found for this skill.</p>
              ) : (
                <div className="space-y-3">
                  {assessments.map((a) => (
                    <div
                      key={a._id}
                      className="flex items-center justify-between p-4 bg-background rounded-lg border border-outline"
                    >
                      <div>
                        <div className="font-medium text-on-surface">{a.title}</div>
                        <div className="text-xs text-on-surface-secondary">
                          {a.durationMinutes} min • {a.questionIds?.length || 0} questions
                        </div>
                      </div>
                      <Link
                        to={`/assessments/${a._id}/instructions`}
                        className="bg-primary text-on-primary font-semibold text-sm px-4 py-2 rounded-lg hover:bg-primary-hover"
                      >
                        Reassess Now →
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>
        )}
      </div>
    </AppShell>
  );
}
