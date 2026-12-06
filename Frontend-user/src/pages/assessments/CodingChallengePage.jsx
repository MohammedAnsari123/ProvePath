import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import AppShell from '../../components/layout/AppShell.jsx';
import Button from '../../components/common/Button.jsx';
import Card from '../../components/common/Card.jsx';
import ErrorMessage from '../../components/common/ErrorMessage.jsx';
import { getApiErrorMessage } from '../../services/apiClient.js';
import { getAssessmentQuestions, submitCode } from '../../services/assessment.service.js';

const LANGUAGES = [
  { id: 63, name: 'JavaScript (Node.js)' },
  { id: 71, name: 'Python 3' },
  { id: 54, name: 'C++ (GCC)' },
  { id: 62, name: 'Java (OpenJDK)' },
];

export default function CodingChallengePage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const attemptId = searchParams.get('attemptId') || '';
  const questionIdParam = searchParams.get('questionId') || '';

  const [questions, setQuestions] = useState([]);
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [languageId, setLanguageId] = useState(63);
  const [code, setCode] = useState('// Write your solution here\n');
  const [stdin, setStdin] = useState('');
  const [result, setResult] = useState(null);
  const [running, setRunning] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    getAssessmentQuestions(id)
      .then((res) => {
        const all = res.data || [];
        const codingOnly = all.filter((q) => q.type === 'coding');
        const list = codingOnly.length > 0 ? codingOnly : all;
        setQuestions(list);
        const initial =
          list.find((q) => q._id === questionIdParam) || list[0] || null;
        setSelectedQuestion(initial);
        if (initial?.starterCode) setCode(initial.starterCode);
      })
      .catch(console.error);
  }, [id, questionIdParam]);

  async function handleRunCode() {
    if (!attemptId || !selectedQuestion?._id) {
      setError('Start an assessment attempt first to submit code.');
      return;
    }
    setRunning(true);
    setError('');
    try {
      const res = await submitCode({
        attemptId,
        questionId: selectedQuestion._id,
        code,
        languageId: +languageId,
        stdin,
      });
      setResult(res.data);
    } catch (err) {
      setError(getApiErrorMessage(err, 'Failed to execute code.'));
    } finally {
      setRunning(false);
    }
  }

  return (
    <AppShell>
      <div className="flex items-center justify-between mb-6">
        <div>
          <Link
            to={attemptId ? `/assessments/${id}/attempt?attemptId=${attemptId}` : `/assessments/${id}/instructions`}
            className="text-primary text-sm hover:underline mb-1 inline-block"
          >
            ← Back to Assessment
          </Link>
          <h1 className="font-grotesk font-bold text-2xl text-on-surface">Coding Challenge</h1>
        </div>
        <select
          value={languageId}
          onChange={(e) => setLanguageId(+e.target.value)}
          className="bg-surface border border-outline rounded-lg px-4 py-2 text-sm text-on-surface"
        >
          {LANGUAGES.map((lang) => (
            <option key={lang.id} value={lang.id}>
              {lang.name}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="font-grotesk font-semibold text-lg text-on-surface mb-3">
            Problem Statement
          </h2>
          {questions.length > 1 && (
            <div className="flex gap-2 mb-4 flex-wrap">
              {questions.map((q, idx) => (
                <button
                  key={q._id}
                  onClick={() => {
                    setSelectedQuestion(q);
                    if (q.starterCode) setCode(q.starterCode);
                  }}
                  className={`px-3 py-1 rounded text-xs font-mono ${
                    selectedQuestion?._id === q._id
                      ? 'bg-primary text-on-primary font-bold'
                      : 'bg-background border border-outline text-on-surface-secondary'
                  }`}
                >
                  Challenge {idx + 1}
                </button>
              ))}
            </div>
          )}
          <p className="text-on-surface font-inter text-sm leading-relaxed mb-4">
            {selectedQuestion?.prompt || 'Select or write a coding solution to test against Judge0.'}
          </p>
          {selectedQuestion?.testCases?.length > 0 && (
            <div className="space-y-2 mt-4">
              <div className="text-xs font-semibold text-on-surface-secondary uppercase">
                Sample Test Cases
              </div>
              {selectedQuestion.testCases.map((tc, i) => (
                <div key={i} className="bg-background border border-outline rounded-lg p-3 text-xs font-mono">
                  <div>Input: {tc.input || '(none)'}</div>
                  <div className="text-primary">Expected: {tc.expectedOutput}</div>
                </div>
              ))}
            </div>
          )}
        </Card>

        <div className="space-y-4">
          <Card>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              rows={14}
              className="w-full bg-background border border-outline rounded-lg p-4 font-mono text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50"
              placeholder="// Write your code here..."
            />
            <div className="mt-4">
              <label className="text-xs text-on-surface-secondary block mb-1">
                Custom Input (stdin)
              </label>
              <input
                type="text"
                value={stdin}
                onChange={(e) => setStdin(e.target.value)}
                className="w-full bg-background border border-outline rounded-lg px-3 py-2 font-mono text-xs text-on-surface"
                placeholder="Optional stdin..."
              />
            </div>
            {error && <ErrorMessage message={error} className="mt-4" />}
            <div className="mt-4 flex justify-end">
              <Button onClick={handleRunCode} loading={running}>
                Run &amp; Submit Code
              </Button>
            </div>
          </Card>

          {result && (
            <Card>
              <div className="flex items-center justify-between mb-2">
                <span className="font-grotesk font-semibold text-sm text-on-surface">
                  Execution Result
                </span>
                <span className="text-xs font-mono text-primary">{result.status}</span>
              </div>
              {result.stdout && (
                <pre className="bg-background border border-outline rounded p-3 text-xs font-mono text-on-surface mb-2 overflow-x-auto">
                  {result.stdout}
                </pre>
              )}
              {result.stderr && (
                <pre className="bg-red-500/10 border border-red-500/20 rounded p-3 text-xs font-mono text-red-400 overflow-x-auto">
                  {result.stderr}
                </pre>
              )}
            </Card>
          )}
        </div>
      </div>
    </AppShell>
  );
}
