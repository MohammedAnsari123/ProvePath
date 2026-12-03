import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Badge from '../../components/common/Badge.jsx';
import Card from '../../components/common/Card.jsx';
import Spinner from '../../components/common/Spinner.jsx';
import { getPublicProfile } from '../../services/credential.service.js';

export default function PublicProfilePage() {
  const { username } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getPublicProfile(username)
      .then((res) => setData(res.data))
      .catch(() => setError('Public profile not found or is private.'))
      .finally(() => setLoading(false));
  }, [username]);

  return (
    <div className="min-h-screen bg-background text-on-surface px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <Link to="/" className="font-grotesk font-bold text-xl">
            Prove<span className="text-primary">Path</span>
          </Link>
          <Badge variant="success">Verified Skill Profile</Badge>
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <Spinner size="lg" />
          </div>
        ) : error ? (
          <Card className="text-center py-12 text-on-surface-secondary">{error}</Card>
        ) : (
          <div className="space-y-6">
            <Card>
              <h1 className="font-grotesk font-bold text-3xl text-on-surface">
                {data?.user?.name || username}
              </h1>
              <p className="text-primary text-sm font-mono mt-1">@{data?.profile?.username}</p>
              {data?.profile?.headline && (
                <p className="text-on-surface mt-3">{data.profile.headline}</p>
              )}
              {data?.profile?.bio && (
                <p className="text-on-surface-secondary text-sm mt-2">{data.profile.bio}</p>
              )}
            </Card>

            <Card>
              <h2 className="font-grotesk font-semibold text-lg text-on-surface mb-4">
                Verified Credentials
              </h2>
              {(data?.credentials || []).length === 0 ? (
                <p className="text-on-surface-secondary text-sm">No public credentials yet.</p>
              ) : (
                <div className="space-y-3">
                  {data.credentials.map((c) => (
                    <div
                      key={c._id}
                      className="flex items-center justify-between p-4 bg-background rounded-lg border border-outline"
                    >
                      <div>
                        <div className="font-medium text-on-surface">{c.title}</div>
                        <div className="text-xs text-on-surface-secondary font-mono">
                          ID: {c.verificationCode} • Score: {c.scorePercentage}%
                        </div>
                      </div>
                      <Link
                        to={`/verification/${c.verificationCode}`}
                        className="text-primary text-xs hover:underline"
                      >
                        Verify →
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
