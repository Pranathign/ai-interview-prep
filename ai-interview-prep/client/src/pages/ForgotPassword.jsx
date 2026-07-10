import { useState } from 'react';
import { Link } from 'react-router-dom';
import api, { errMsg } from '../api/client';
import AuthShell from '../components/AuthShell';
import Alert from '../components/Alert';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);
    try {
      const res = await api.post('/auth/forgot-password', { email });
      setMessage(res.data.message);
    } catch (err) {
      setError(errMsg(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell title="Forgot password" subtitle="We'll email you a reset link">
      <form onSubmit={submit} className="space-y-4">
        <Alert>{error}</Alert>
        <Alert type="success">{message}</Alert>
        <div>
          <label className="label" htmlFor="email">Email</label>
          <input id="email" type="email" className="input" required placeholder="you@example.com"
            value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <button className="btn-primary w-full" disabled={loading}>
          {loading ? 'Sending...' : 'Send reset link'}
        </button>
        <p className="text-sm text-center">
          <Link to="/login" className="text-brand-500 hover:underline">Back to login</Link>
        </p>
      </form>
    </AuthShell>
  );
}
