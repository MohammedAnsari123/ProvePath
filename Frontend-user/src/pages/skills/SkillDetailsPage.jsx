import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import AppShell from '../../components/layout/AppShell.jsx';
import Badge from '../../components/common/Badge.jsx';
import Card from '../../components/common/Card.jsx';
import Spinner from '../../components/common/Spinner.jsx';
import {
  getAssessmentsBySkill,
  getSkillBySlug,
  getTopicsBySkill,
} from '../../services/assessment.service.js';

export default function SkillDetailsPage() {
  const { skillSlug } = useParams();
  const [skill, setSkill] = useState(null);
  const [topics, setTopics] = useState([]);
  const [assessments, setAssessments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const skillRes = await getSkillBySlug(skillSlug || 'javascript');
        const skillData = skillRes.data;
        setSkill(skillData);
        if (skillData?._id) {
          const [tRes, aRes] = await Promise.all([
            getTopicsBySkill(skillData._id),
            getAssessmentsBySkill(skillData._id),
          ]);
          setTopics(tRes.data || []);
          setAssessments(aRes.data || []);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [skillSlug]);

  if (loading) {
    return (
      <AppShell>
        <div className="flex justify-center py-16">
          <Spinner size="lg" />
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <Link to="/assessments" className="text-primary text-sm hover:underline mb-4 inline-block">
        ← Back to Skills Library
      </Link>

      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <h1 className="font-grotesk font-bold text-3xl text-on-surface">
            {skill?.name || skillSlug}
          </h1>
          <Badge variant="success">Active Skill</Badge>
        </div>
        <p className="text-on-surface-secondary max-w-3xl">
          {skill?.description || 'Structured practical skill assessment and topic breakdown.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <h2 className="font-grotesk font-semibold text-lg text-on-surface mb-4">
            Topics Covered
          </h2>
          {topics.length === 0 ? (
            <p className="text-on-surface-secondary text-sm">Topics will appear here soon.</p>
          ) : (
            <ul className="space-y-3">
              {topics.map((t) => (
                <li key={t._id} className="p-3 bg-background rounded-lg border border-outline">
                  <div className="font-inter font-medium text-sm text-on-surface">{t.name}</div>
                  {t.description && (
                    <div className="text-xs text-on-surface-secondary mt-1">{t.description}</div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card className="lg:col-span-2">
          <h2 className="font-grotesk font-semibold text-lg text-on-surface mb-4">
            Available Assessments
          </h2>
          {assessments.length === 0 ? (
            <p className="text-on-surface-secondary text-sm">
              No published assessments for this skill yet.
            </p>
          ) : (
            <div className="space-y-4">
              {assessments.map((a) => (
                <div
                  key={a._id}
                  className="p-4 bg-background rounded-xl border border-outline flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-grotesk font-semibold text-on-surface">{a.title}</h3>
                      <Badge>{a.difficulty}</Badge>
                    </div>
                    <p className="text-xs text-on-surface-secondary">
                      ⏱ {a.durationMinutes} min • 📝 {a.questionIds?.length || 0} questions • 🎯 Pass{' '}
                      {a.passingPercentage}%
                    </p>
                  </div>
                  <Link
                    to={`/assessments/${a._id}/instructions`}
                    className="bg-primary text-on-primary font-semibold text-sm px-4 py-2 rounded-lg hover:bg-primary-hover transition-colors text-center"
                  >
                    Start Assessment →
                  </Link>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </AppShell>
  );
}
