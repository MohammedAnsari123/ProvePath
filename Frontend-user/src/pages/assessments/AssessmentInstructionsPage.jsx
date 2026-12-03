import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AppShell from '../../components/layout/AppShell.jsx';
import Card from '../../components/common/Card.jsx';
import Button from '../../components/common/Button.jsx';
import Spinner from '../../components/common/Spinner.jsx';
import { getAssessmentById, startAttempt } from '../../services/assessment.service.js';

export default function AssessmentInstructionsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [assessment, setAssessment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [starting, setStarting] = useState(false);

  useEffect(() => {
    getAssessmentById(id)
      .then((res) => setAssessment(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  async function handleStart() {
    setStarting(true);
    try {
      const res = await startAttempt(id);
      navigate(`/assessments/${id}/attempt?attemptId=${res.data._id}`);
    } catch (err) {
      console.error(err);
    } finally {
      setStarting(false);
    }
  }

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
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="font-grotesk font-bold text-3xl text-on-surface mb-2">
            {assessment?.title}
          </h1>
          <p className="text-on-surface-secondary">{assessment?.description}</p>
        </div>
        <Card className="mb-6">
          <h2 className="font-grotesk font-semibold text-lg text-on-surface mb-4">
            Assessment Details
          </h2>
          <div className="grid grid-cols-2 gap-4 text-sm font-inter">
            <div className="flex justify-between p-3 bg-background rounded-lg">
              <span className="text-on-surface-secondary">Duration</span>
              <span className="text-on-surface font-medium">
                {assessment?.durationMinutes} minutes
              </span>
            </div>
            <div className="flex justify-between p-3 bg-background rounded-lg">
              <span className="text-on-surface-secondary">Questions</span>
              <span className="text-on-surface font-medium">
                {assessment?.questionIds?.length || 0}
              </span>
            </div>
            <div className="flex justify-between p-3 bg-background rounded-lg">
              <span className="text-on-surface-secondary">Passing Score</span>
              <span className="text-on-surface font-medium">{assessment?.passingPercentage}%</span>
            </div>
            <div className="flex justify-between p-3 bg-background rounded-lg">
              <span className="text-on-surface-secondary">Difficulty</span>
              <span className="text-on-surface font-medium capitalize">
                {assessment?.difficulty}
              </span>
            </div>
          </div>
        </Card>
        <Card className="mb-8">
          <h2 className="font-grotesk font-semibold text-lg text-on-surface mb-4">Instructions</h2>
          <ul className="space-y-3 text-sm font-inter text-on-surface-secondary">
            <li className="flex gap-3">
              <span className="text-primary font-bold">•</span>Answer all questions before the
              timer expires.
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-bold">•</span>Your answers are auto-saved as you
              proceed.
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-bold">•</span>Do not refresh the page during the
              assessment.
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-bold">•</span>Question types include MCQ, output
              prediction, debugging, and coding.
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-bold">•</span>Once submitted, you cannot change your
              answers.
            </li>
          </ul>
        </Card>
        <Button onClick={handleStart} loading={starting} className="w-full" size="lg">
          Begin Assessment →
        </Button>
      </div>
    </AppShell>
  );
}
