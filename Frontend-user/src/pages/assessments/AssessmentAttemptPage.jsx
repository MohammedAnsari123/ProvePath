import { useEffect, useState, useCallback, useRef } from 'react';
import { Link, useParams, useSearchParams, useNavigate } from 'react-router-dom';
import AppShell from '../../components/layout/AppShell.jsx';
import Spinner from '../../components/common/Spinner.jsx';
import Button from '../../components/common/Button.jsx';
import {
  getActiveAttempt,
  getAssessmentById,
  getAssessmentQuestions,
  saveAnswer,
  submitAttempt,
} from '../../services/assessment.service.js';

function Timer({ expiresAt, onExpire }) {
  const [remaining, setRemaining] = useState(0);

  useEffect(() => {
    function update() {
      const diff = Math.max(0, Math.floor((new Date(expiresAt) - Date.now()) / 1000));
      setRemaining(diff);
      if (diff === 0) onExpire();
    }
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [expiresAt, onExpire]);

  const mins = Math.floor(remaining / 60);
  const secs = remaining % 60;
  const isLow = remaining < 300;

  return (
    <div className={`font-mono font-bold text-lg ${isLow ? 'text-red-400' : 'text-on-surface'}`}>
      ⏱ {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
    </div>
  );
}

function MCQQuestion({ question, value, onChange }) {
  return (
    <div className="space-y-3">
      {(question.options || []).map((opt, i) => (
        <label
          key={i}
          className={`flex items-center gap-3 p-4 rounded-lg border cursor-pointer transition-colors ${value === opt._id ? 'border-primary bg-primary/10' : 'border-outline bg-background hover:border-outline/60'}`}
        >
          <input
            type="radio"
            name={question._id}
            value={opt._id}
            checked={value === opt._id}
            onChange={() => onChange(opt._id)}
            className="hidden"
          />
          <div
            className={`w-4 h-4 rounded-full border-2 flex-shrink-0 ${value === opt._id ? 'border-primary bg-primary' : 'border-outline'}`}
          />
          <span className="font-inter text-on-surface text-sm">{opt.text}</span>
        </label>
      ))}
    </div>
  );
}

function OutputPredictionQuestion({ question, value, onChange }) {
  return (
    <div className="space-y-4">
      {question.codeSnippet && (
        <pre className="bg-background border border-outline rounded-lg p-4 font-mono text-sm text-on-surface overflow-x-auto">
          {question.codeSnippet}
        </pre>
      )}
      <div>
        <label className="text-sm font-inter font-medium text-on-surface-secondary mb-2 block">
          Your predicted output:
        </label>
        <input
          type="text"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-surface border border-outline rounded-lg px-4 py-2.5 font-mono text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
          placeholder="Type the exact output..."
        />
      </div>
    </div>
  );
}

function DebuggingQuestion({ question, value, onChange }) {
  return (
    <div className="space-y-4">
      {question.codeSnippet && (
        <pre className="bg-background border border-outline rounded-lg p-4 font-mono text-sm text-on-surface overflow-x-auto">
          {question.codeSnippet}
        </pre>
      )}
      <div>
        <label className="text-sm font-inter font-medium text-on-surface-secondary mb-2 block">
          Fixed / corrected answer:
        </label>
        <input
          type="text"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-surface border border-outline rounded-lg px-4 py-2.5 font-mono text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
          placeholder="Enter your answer..."
        />
      </div>
    </div>
  );
}

function CodingQuestion({ question, value, onChange, assessmentId, attemptId }) {
  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Link
          to={`/assessments/${assessmentId}/coding?attemptId=${attemptId || ''}&questionId=${question._id}`}
          className="text-xs text-primary hover:underline font-inter"
        >
          Open in Full Coding Sandbox →
        </Link>
      </div>
      <textarea
        value={value || question.starterCode || ''}
        onChange={(e) => onChange(e.target.value)}
        rows={12}
        className="w-full bg-background border border-outline rounded-lg p-4 font-mono text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary resize-y"
        placeholder="Write your solution here..."
      />
    </div>
  );
}

export default function AssessmentAttemptPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const attemptId = searchParams.get('attemptId');
  const navigate = useNavigate();
  const [assessment, setAssessment] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [reviewFlags, setReviewFlags] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [attempt, setAttempt] = useState(null);
  const pendingSavesRef = useRef({});

  useEffect(() => {
    async function load() {
      try {
        const [aRes, qRes, attRes] = await Promise.all([
          getAssessmentById(id),
          getAssessmentQuestions(id),
          getActiveAttempt(id),
        ]);
        setAssessment(aRes.data);
        setQuestions(qRes.data || []);
        setAttempt(attRes.data);
        const hydratedAnswers = {};
        const hydratedReview = {};
        for (const a of attRes.data?.answers || []) {
          const qId = a.questionId?._id || a.questionId;
          if (!qId) continue;
          const val = a.selectedOptionId || a.textResponse || a.codeResponse;
          if (val !== undefined && val !== null) hydratedAnswers[qId] = val;
          if (a.isMarkedForReview) hydratedReview[qId] = true;
        }
        setAnswers(hydratedAnswers);
        setReviewFlags(hydratedReview);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  function handleAnswerChange(questionId, value) {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
    if (attemptId) {
      pendingSavesRef.current[questionId] = saveAnswer(
        attemptId,
        questionId,
        value,
        reviewFlags[questionId]
      ).catch(console.error);
    }
  }

  function toggleReview(questionId) {
    const nextFlag = !reviewFlags[questionId];
    setReviewFlags((prev) => ({ ...prev, [questionId]: nextFlag }));
    if (attemptId) {
      pendingSavesRef.current[questionId] = saveAnswer(
        attemptId,
        questionId,
        answers[questionId],
        nextFlag
      ).catch(console.error);
    }
  }

  const executeSubmit = useCallback(async () => {
    if (!attemptId) return;
    setSubmitting(true);
    try {
      await Promise.all(Object.values(pendingSavesRef.current));
      const res = await submitAttempt(attemptId);
      navigate(`/assessments/${id}/result/${res.data._id}`);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  }, [attemptId, id, navigate]);

  function handleSubmit() {
    if (!window.confirm('Submit the assessment? This cannot be undone.')) return;
    executeSubmit();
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

  const question = questions[currentIdx];

  return (
    <div className="min-h-screen bg-background text-on-surface">
      <div className="bg-surface border-b border-outline sticky top-0 z-50 px-4 py-3">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div>
            <span className="font-grotesk font-semibold text-on-surface">{assessment?.title}</span>
            <span className="text-on-surface-secondary text-sm ml-3">
              {currentIdx + 1} / {questions.length}
            </span>
          </div>
          {attempt?.expiresAt && <Timer expiresAt={attempt.expiresAt} onExpire={executeSubmit} />}
          <Button onClick={handleSubmit} loading={submitting} size="sm" variant="primary">
            Submit
          </Button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <div className="bg-surface border border-outline rounded-xl p-4 sticky top-20">
              <p className="text-on-surface-secondary text-xs font-inter mb-3">Questions</p>
              <div className="grid grid-cols-5 lg:grid-cols-4 gap-2">
                {questions.map((q, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentIdx(i)}
                    className={`w-full aspect-square rounded-lg text-sm font-mono font-bold transition-colors ${
                      i === currentIdx
                        ? 'bg-primary text-on-primary'
                        : reviewFlags[q._id]
                          ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/40'
                          : answers[q._id]
                            ? 'bg-primary/20 text-primary border border-primary/40'
                            : 'bg-background border border-outline text-on-surface-secondary hover:border-outline/60'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            {question ? (
              <div className="bg-surface border border-outline rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-on-surface-secondary text-xs font-inter uppercase tracking-wide">
                      {question.type?.replace('_', ' ')}
                    </span>
                    <span className="text-on-surface-secondary text-xs">•</span>
                    <span className="text-on-surface-secondary text-xs capitalize">
                      {question.difficulty}
                    </span>
                    <span className="text-on-surface-secondary text-xs">•</span>
                    <span className="text-on-surface-secondary text-xs">
                      {question.marks || 1} mark{question.marks !== 1 ? 's' : ''}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleReview(question._id)}
                    className={`text-xs px-2.5 py-1 rounded border transition-colors ${
                      reviewFlags[question._id]
                        ? 'border-yellow-500/40 bg-yellow-500/10 text-yellow-400'
                        : 'border-outline text-on-surface-secondary hover:text-on-surface'
                    }`}
                  >
                    {reviewFlags[question._id] ? '★ Marked for Review' : '☆ Mark for Review'}
                  </button>
                </div>
                <h2 className="font-inter font-medium text-on-surface text-lg mb-6">
                  {question.prompt}
                </h2>

                {question.type === 'mcq' && (
                  <MCQQuestion
                    question={question}
                    value={answers[question._id]}
                    onChange={(v) => handleAnswerChange(question._id, v)}
                  />
                )}
                {question.type === 'output_prediction' && (
                  <OutputPredictionQuestion
                    question={question}
                    value={answers[question._id]}
                    onChange={(v) => handleAnswerChange(question._id, v)}
                  />
                )}
                {question.type === 'debugging' && (
                  <DebuggingQuestion
                    question={question}
                    value={answers[question._id]}
                    onChange={(v) => handleAnswerChange(question._id, v)}
                  />
                )}
                {question.type === 'coding' && (
                  <CodingQuestion
                    question={question}
                    value={answers[question._id]}
                    onChange={(v) => handleAnswerChange(question._id, v)}
                    assessmentId={id}
                    attemptId={attemptId}
                  />
                )}

                <div className="flex items-center justify-between mt-8">
                  <Button
                    variant="secondary"
                    onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                    disabled={currentIdx === 0}
                  >
                    ← Previous
                  </Button>
                  {currentIdx < questions.length - 1 ? (
                    <Button onClick={() => setCurrentIdx((i) => i + 1)}>Next →</Button>
                  ) : (
                    <Button onClick={handleSubmit} loading={submitting}>
                      Submit Assessment
                    </Button>
                  )}
                </div>
              </div>
            ) : (
              <div className="text-center py-16 text-on-surface-secondary">
                No questions found.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
