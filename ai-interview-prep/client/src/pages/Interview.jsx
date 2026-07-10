import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import api, { errMsg } from '../api/client';
import Alert from '../components/Alert';
import Loader from '../components/Loader';

export default function Interview() {
  const [params] = useSearchParams();
  const navigate = useNavigate();

  const [type, setType] = useState(params.get('type') === 'technical' ? 'technical' : 'hr');
  const [role, setRole] = useState('Software Engineer');
  const [level, setLevel] = useState('fresher');

  const [interview, setInterview] = useState(null);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState('');

  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [finishing, setFinishing] = useState(false);

  const start = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const res = await api.post('/interviews/start', { type, role, level });
      setInterview(res.data.interview);
      setIndex(0);
      setAnswer('');
    } catch (err) {
      setError(errMsg(err));
    } finally {
      setBusy(false);
    }
  };

  const next = async () => {
    setError('');
    setBusy(true);
    try {
      await api.put(`/interviews/${interview._id}/answer`, { index, answer });
      if (index + 1 < interview.questions.length) {
        setIndex(index + 1);
        setAnswer('');
      } else {
        setFinishing(true);
        const res = await api.post(`/interviews/${interview._id}/finish`);
        navigate(`/feedback/${res.data.interview._id}`);
      }
    } catch (err) {
      setError(errMsg(err));
      setFinishing(false);
    } finally {
      setBusy(false);
    }
  };

  if (finishing) return <Loader text="AI is evaluating your answers..." />;

  // ---- Setup screen ----
  if (!interview) {
    return (
      <div className="max-w-xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-semibold">Start a mock interview</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            5 questions. Answer in your own words. AI scores every answer and gives feedback.
          </p>
        </div>
        <form onSubmit={start} className="card space-y-4">
          <Alert>{error}</Alert>
          <div>
            <span className="label">Interview type</span>
            <div className="grid grid-cols-2 gap-3">
              {['hr', 'technical'].map((t) => (
                <button
                  type="button"
                  key={t}
                  onClick={() => setType(t)}
                  className={`rounded-xl border px-4 py-3 text-sm font-medium transition-colors ${
                    type === t
                      ? 'border-brand-500 bg-brand-50 dark:bg-brand-500/10 text-brand-600 dark:text-brand-400'
                      : 'border-slate-300 dark:border-edge hover:border-brand-400'
                  }`}
                >
                  {t === 'hr' ? '🗣️ HR / Behavioral' : '💻 Technical'}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="label" htmlFor="role">Role you're preparing for</label>
            <input id="role" className="input" value={role} onChange={(e) => setRole(e.target.value)}
              placeholder="e.g. Data Analyst, QA Engineer" required />
          </div>
          <div>
            <label className="label" htmlFor="level">Experience level</label>
            <select id="level" className="input" value={level} onChange={(e) => setLevel(e.target.value)}>
              <option value="fresher">Fresher</option>
              <option value="junior">Junior (0-2 yrs)</option>
              <option value="mid">Mid (2-5 yrs)</option>
              <option value="senior">Senior (5+ yrs)</option>
            </select>
          </div>
          <button className="btn-primary w-full" disabled={busy}>
            {busy ? 'Generating questions...' : 'Start interview'}
          </button>
        </form>
      </div>
    );
  }

  // ---- Question screen ----
  const q = interview.questions[index];
  const isLast = index + 1 === interview.questions.length;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400">
            {interview.type === 'hr' ? 'HR interview' : 'Technical interview'} · {interview.role}
          </p>
          <h1 className="text-lg font-semibold mt-1">Question {index + 1} of {interview.questions.length}</h1>
        </div>
        <div className="flex gap-1.5">
          {interview.questions.map((_, i) => (
            <span key={i} className={`h-1.5 w-6 rounded-full ${i <= index ? 'bg-brand-500' : 'bg-slate-300 dark:bg-edge'}`} />
          ))}
        </div>
      </div>

      <div className="card">
        <p className="text-lg leading-relaxed">{q.question}</p>
      </div>

      <div className="space-y-3">
        <Alert>{error}</Alert>
        <textarea
          className="input min-h-44"
          placeholder="Type your answer here. Be specific — use examples where you can."
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
        />
        <div className="flex justify-end">
          <button onClick={next} className="btn-primary" disabled={busy || !answer.trim()}>
            {busy ? 'Saving...' : isLast ? 'Finish & get feedback' : 'Next question'}
          </button>
        </div>
      </div>
    </div>
  );
}
