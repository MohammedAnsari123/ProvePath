import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Badge from '../../components/common/Badge.jsx';
import Card from '../../components/common/Card.jsx';
import Spinner from '../../components/common/Spinner.jsx';
import { verifyCredential } from '../../services/credential.service.js';

export default function CredentialVerificationPage() {
  const { credentialId } = useParams();
  const [credential, setCredential] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    verifyCredential(credentialId)
      .then((res) => setCredential(res.data))
      .catch(() => setError('Credential not found or invalid verification ID.'))
      .finally(() => setLoading(false));
  }, [credentialId]);

  return (
    <div className="min-h-screen bg-background text-on-surface px-4 py-12">
      <div className="max-w-xl mx-auto">
        <Link to="/" className="font-grotesk font-bold text-xl mb-8 inline-block">
          Prove<span className="text-primary">Path</span>
        </Link>

        {loading ? (
          <div className="flex justify-center py-16">
            <Spinner size="lg" />
          </div>
        ) : error ? (
          <Card className="text-center py-12 text-red-400">{error}</Card>
        ) : (
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h1 className="font-grotesk font-bold text-2xl text-on-surface">
                Credential Verification
              </h1>
              <Badge variant={credential?.revokedAt ? 'danger' : 'success'}>
                {credential?.revokedAt ? 'Revoked' : 'Verified Valid'}
              </Badge>
            </div>
            <div className="space-y-3 text-sm font-inter">
              <div>
                <span className="text-on-surface-secondary">Credential ID: </span>
                <span className="font-mono text-primary">{credential?.verificationCode}</span>
              </div>
              <div>
                <span className="text-on-surface-secondary">Candidate: </span>
                <span className="text-on-surface">{credential?.userId?.name || 'Verified Candidate'}</span>
              </div>
              <div>
                <span className="text-on-surface-secondary">Skill: </span>
                <span className="text-on-surface">{credential?.skillId?.name || credential?.title}</span>
              </div>
              <div>
                <span className="text-on-surface-secondary">Score: </span>
                <span className="font-mono text-on-surface">{credential?.scorePercentage}%</span>
              </div>
              <div>
                <span className="text-on-surface-secondary">Issued: </span>
                <span className="text-on-surface">
                  {credential?.issuedAt ? new Date(credential.issuedAt).toLocaleDateString() : '—'}
                </span>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
