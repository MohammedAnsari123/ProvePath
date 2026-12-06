import { useEffect, useState } from 'react';
import { Activity } from 'lucide-react';
import apiClient from '../../../services/apiClient.js';

export default function SystemHealthBadge() {
  const [status, setStatus] = useState('checking');
  const [dbStatus, setDbStatus] = useState('unknown');

  useEffect(() => {
    let active = true;
    apiClient
      .get('/health')
      .then((res) => {
        if (!active) return;
        const payload = res.data?.data || res.data || {};
        setStatus(payload.status === 'ok' ? 'online' : 'degraded');
        setDbStatus(payload.database?.state || 'unknown');
      })
      .catch(() => {
        if (active) {
          setStatus('offline');
          setDbStatus('disconnected');
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const styles = {
    checking: 'text-on-surface-secondary border-outline',
    online: 'text-success border-success/30',
    degraded: 'text-warning border-warning/30',
    offline: 'text-error border-error/30',
  };

  return (
    <div
      className={`hidden xl:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-background-subtle border text-[11px] font-mono ${styles[status]}`}
      title={`API: ${status} | DB: ${dbStatus}`}
    >
      <Activity className="w-3.5 h-3.5" />
      <span>
        {status === 'checking'
          ? 'Checking...'
          : status === 'online'
            ? `API OK • DB ${dbStatus}`
            : `API ${status}`}
      </span>
    </div>
  );
}
