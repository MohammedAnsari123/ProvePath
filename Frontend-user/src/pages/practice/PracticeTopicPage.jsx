import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import AppShell from '../../components/layout/AppShell.jsx';
import Button from '../../components/common/Button.jsx';
import Card from '../../components/common/Card.jsx';
import Spinner from '../../components/common/Spinner.jsx';
import { getPracticeQuestions, submitPracticeAnswer } from '../../services/improvement.service.js';

export default function PracticeTopicPage() {
  const { topicId } = useParams();
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [feedback, setFeedback] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPracticeQuestions(topicId)
      .then((res) => setQuestions(res.data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [topicId]);

  async function handleCheck(questionId) {
    try {
      const res = await submitPracticeAnswer(questionId, answers[questionId] || '');
      setFeedback((prev) => ({ ...prev, [questionId]: res.data }));
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <AppShell>
      <Link to="/practice" className="text-primary text-sm hover:underline mb-4 inline-block">
        ← Back to Practice Center
      </Link>
      <h1 className="font-grotesk font-bold text-3xl text-on-surface mb-6">Topic Practice</h1>

      {loading ? (
        <div className="flex justify-center py-16">
          <Spinner size="lg" />
        </div>
      ) : questions.length === 0 ? (
        <Card className="text-center py-12 text-on-surface-secondary">
          No practice questions found for this topic.
        </Card>
      ) : (
        <div className="space-y-6">
          {questions.map((q, idx) => (
            <Card key={q._id}>
              <div className="text-xs font-mono text-on-surface-secondary mb-2">
                Question {idx + 1} • {q.type}
              </div>
              <p className="font-inter text-on-surface mb-4">{q.prompt}</p>
              {q.codeSnippet && (
                <pre className="bg-background border border-outline rounded-lg p-3 font-mono text-xs text-on-surface mb-4 overflow-x-auto">
                  {q.codeSnippet}
                </pre>
              )}
              {q.type === 'mcq' ? (
                <div className="space-y-2 mb-4">
                  {(q.options || []).map((opt) => (
                    <label
                      key={opt._id}
                      className="flex items-center gap-2 p-3 rounded border border-outline bg-background cursor-pointer text-sm"
                    >
                      <input
                        type="radio"
                        name={q._id}
                        value={opt._id}
                        checked={answers[q._id] === opt._id}
                        onChange={() => setAnswers((p) => ({ ...p, [q._id]: opt._id }))}
                      />
                      <span>{opt.text}</span>
                    </label>
                  ))}
                </div>
              ) : (
                <input
                  type="text"
                  value={answers[q._id] || ''}
                  onChange={(e) => setAnswers((p) => ({ ...p, [q._id]: e.target.value }))}
                  className="w-full bg-background border border-outline rounded-lg px-4 py-2 text-sm font-mono mb-4"
                  placeholder="Enter your answer..."
                />
              )}
              <Button size="sm" onClick={() => handleCheck(q._id)}>
                Check Answer
              </Button>
              {feedback[q._id] && (
                <div
                  className={`mt-4 p-3 rounded-lg border text-sm ${
                    feedback[q._id].isCorrect
                      ? 'bg-primary/10 border-primary/30 text-primary'
                      : 'bg-red-500/10 border-red-500/30 text-red-400'
                  }`}
                >
                  <div className="font-semibold mb-1">
                    {feedback[q._id].isCorrect ? '✓ Correct!' : '✗ Incorrect'}
                  </div>
                  <div className="text-on-surface-secondary">{feedback[q._id].explanation}</div>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </AppShell>
  );
}
