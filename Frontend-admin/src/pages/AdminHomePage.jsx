import { useEffect, useState } from 'react';
import { StatusBadge } from '../components/common/StatusBadge.jsx';
import { apiClient } from '../services/apiClient.js';

export function AdminHomePage() {
  const [apiStatus, setApiStatus] = useState('checking');

  useEffect(() => {
    apiClient
      .get('/health')
      .then((res) => setApiStatus(res.data?.data?.status === 'ok' ? 'connected' : 'degraded'))
      .catch(() => setApiStatus('offline'));
  }, []);

  return (
    <main className="min-h-screen bg-surface text-on-surface flex items-center justify-center p-6">
      <section className="max-w-xl w-full rounded-md border border-outline-variant bg-surface-container p-8 space-y-5">
        <div className="flex items-center justify-between gap-4">
          <span className="inline-flex items-center rounded-full border border-outline-variant bg-primary-container px-3 py-1 text-xs font-medium text-on-primary-container">
            ProvePath Admin Console
          </span>
          <StatusBadge label="API" value={apiStatus} />
        </div>
        <h1 className="font-display text-3xl font-bold tracking-tight text-on-surface">
          Skills, Questions &amp; Assessments
        </h1>
        <p className="text-sm text-on-surface-variant leading-relaxed">
          MERN stack (JavaScript) admin foundation is ready. Start{' '}
          <code className="font-mono text-on-primary-container">backend-node</code> on port 4000 to
          manage skills, topics, questions, and test cases.
        </p>
      </section>
    </main>
  );
}
