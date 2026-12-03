import { useState } from 'react';
import { Link } from 'react-router-dom';
import Input from '../../components/common/Input.jsx';
import Button from '../../components/common/Button.jsx';
import ErrorMessage from '../../components/common/ErrorMessage.jsx';
import { forgotPassword } from '../../services/auth.service.js';
import { getApiErrorMessage } from '../../services/apiClient.js';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await forgotPassword(email);
      setSent(true);
    } catch (err) {
      setError(getApiErrorMessage(err, 'Something went wrong.'));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="font-grotesk font-bold text-2xl text-on-surface">
            Prove<span className="text-primary">Path</span>
          </Link>
          <h1 className="font-grotesk font-bold text-3xl text-on-surface mt-6 mb-2">
            Reset Password
          </h1>
          <p className="text-on-surface-secondary text-sm">
            Enter your email and we&apos;ll send reset instructions.
          </p>
        </div>
        <div className="bg-surface border border-outline rounded-2xl p-8">
          {sent ? (
            <div className="text-center">
              <div className="text-4xl mb-4">📧</div>
              <p className="text-on-surface font-inter mb-6">
                Check your inbox for reset instructions.
              </p>
              <Link to="/login" className="text-primary hover:underline text-sm">
                Back to login
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <Input
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />
              <ErrorMessage message={error} />
              <Button type="submit" loading={loading} className="w-full">
                Send Reset Link
              </Button>
              <p className="text-center text-on-surface-secondary text-sm">
                <Link to="/login" className="text-primary hover:underline">
                  Back to login
                </Link>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
