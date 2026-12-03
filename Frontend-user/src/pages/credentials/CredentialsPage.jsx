import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AppShell from '../../components/layout/AppShell.jsx';
import Badge from '../../components/common/Badge.jsx';
import Card from '../../components/common/Card.jsx';
import Spinner from '../../components/common/Spinner.jsx';
import { getMyCredentials } from '../../services/credential.service.js';

export default function CredentialsPage() {
  const [credentials, setCredentials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyCredentials()
      .then((res) => setCredentials(res.data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <AppShell>
      <div className="mb-8">
        <h1 className="font-grotesk font-bold text-3xl text-on-surface mb-2">My Credentials</h1>
        <p className="text-on-surface-secondary">
          Verifiable skill credentials earned from passed ProvePath assessments.
        </p>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <Spinner size="lg" />
        </div>
      ) : credentials.length === 0 ? (
        <Card className="text-center py-12">
          <p className="text-on-surface-secondary mb-4">No credentials issued yet.</p>
          <Link to="/assessments" className="text-primary hover:underline text-sm">
            Pass an assessment to earn your first credential →
          </Link>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {credentials.map((c) => (
            <Card key={c._id}>
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-grotesk font-semibold text-lg text-on-surface">{c.title}</h3>
                <Badge variant={c.revokedAt ? 'danger' : 'success'}>
                  {c.revokedAt ? 'Revoked' : 'Valid'}
                </Badge>
              </div>
              <p className="text-xs font-mono text-on-surface-secondary mb-4">
                Verification ID: {c.verificationCode} • Score: {c.scorePercentage}%
              </p>
              <Link
                to={`/verification/${c.verificationCode}`}
                className="text-primary text-sm hover:underline"
              >
                Open Verification Page →
              </Link>
            </Card>
          ))}
        </div>
      )}
    </AppShell>
  );
}
