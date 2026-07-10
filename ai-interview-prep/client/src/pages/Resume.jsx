import { useEffect, useState } from 'react';
import api, { errMsg } from '../api/client';
import ScoreRing from '../components/ScoreRing';
import Alert from '../components/Alert';
import Loader from '../components/Loader';

function AnalysisCard({ resume }) {
  const Section = ({ title, items, tone }) => {
    if (!items?.length) return null;
    const dot = tone === 'good' ? 'bg-green-500' : tone === 'bad' ? 'bg-red-500' : 'bg-brand-500';
    return (
      <div>
        <h4 className="font-semibold mb-2">{title}</h4>
        <ul className="space-y-1.5">
          {items.map((s, i) => (
            <li key={i} className="flex gap-2 text-sm text-slate-600 dark:text-slate-300">
              <span className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 ${dot}`} />
              {s}
            </li>
          ))}
        </ul>
      </div>
    );
  };

  const Chip = ({ text, tone }) => (
    <span
      className={`text-xs px-2.5 py-1 rounded-full border ${
        tone === 'good'
          ? 'border-green-300 text-green-700 dark:border-green-800 dark:text-green-300'
          : 'border-red-300 text-red-700 dark:border-red-800 dark:text-red-300'
      }`}
    >
      {text}
    </span>
  );

  return (
    <div className="card space-y-6">
      <div className="flex flex-col sm:flex-row gap-6 items-center">
        <ScoreRing score={resume.atsScore ?? 0} label="ATS score" />
        <div className="flex-1">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {resume.fileName} · Target role: {resume.targetRole}
          </p>
          <p className="mt-2">{resume.summary}</p>
          <a href={resume.fileUrl} target="_blank" rel="noreferrer" className="text-sm text-brand-500 hover:underline mt-2 inline-block">
            View uploaded PDF →
          </a>
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <Section title="Strengths" items={resume.strengths} tone="good" />
        <Section title="Weaknesses" items={resume.weaknesses} tone="bad" />
      </div>
      <Section title="Suggestions to improve" items={resume.suggestions} />
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <h4 className="font-semibold mb-2">Matched keywords</h4>
          <div className="flex flex-wrap gap-2">
            {(resume.matchedKeywords || []).map((k, i) => <Chip key={i} text={k} tone="good" />)}
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Missing keywords</h4>
          <div className="flex flex-wrap gap-2">
            {(resume.missingKeywords || []).map((k, i) => <Chip key={i} text={k} tone="bad" />)}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Resume() {
  const [file, setFile] = useState(null);
  const [targetRole, setTargetRole] = useState('Software Engineer');
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState('');
  const [current, setCurrent] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadHistory = () =>
    api.get('/resumes').then((res) => {
      setHistory(res.data.resumes);
      if (!current && res.data.resumes[0]) setCurrent(res.data.resumes[0]);
    });

  useEffect(() => {
    loadHistory().finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const analyze = async (e) => {
    e.preventDefault();
    if (!file) return setError('Choose a PDF file first');
    setError('');
    setAnalyzing(true);
    try {
      const data = new FormData();
      data.append('file', file);
      data.append('targetRole', targetRole);
      const res = await api.post('/resumes/upload', data);
      setCurrent(res.data.resume);
      setFile(null);
      loadHistory();
    } catch (err) {
      setError(errMsg(err));
    } finally {
      setAnalyzing(false);
    }
  };

  const remove = async (id) => {
    if (!confirm('Delete this resume analysis?')) return;
    await api.delete(`/resumes/${id}`);
    if (current?._id === id) setCurrent(null);
    loadHistory();
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Resume analyzer</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          Upload a PDF resume. AI reads it, scores it against ATS systems, and tells you what to fix.
        </p>
      </div>

      <form onSubmit={analyze} className="card space-y-4">
        <Alert>{error}</Alert>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="label" htmlFor="file">Resume (PDF, max 5 MB)</label>
            <input
              id="file"
              type="file"
              accept="application/pdf"
              className="input file:mr-3 file:border-0 file:bg-brand-500 file:text-white file:rounded-lg file:px-3 file:py-1.5"
              onChange={(e) => setFile(e.target.files[0])}
            />
          </div>
          <div>
            <label className="label" htmlFor="role">Target role</label>
            <input id="role" className="input" value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)} placeholder="e.g. Data Analyst" />
          </div>
        </div>
        <button className="btn-primary" disabled={analyzing}>
          {analyzing ? 'Analyzing with AI...' : 'Upload & analyze'}
        </button>
      </form>

      {analyzing && <Loader text="Reading your resume and calculating ATS score..." />}
      {current && !analyzing && <AnalysisCard resume={current} />}

      {history.length > 0 && (
        <div className="card">
          <h3 className="font-semibold mb-3">Previous analyses</h3>
          <ul className="divide-y divide-slate-200 dark:divide-edge">
            {history.map((r) => (
              <li key={r._id} className="py-3 flex items-center justify-between gap-3">
                <button className="text-left flex-1 hover:text-brand-500" onClick={() => setCurrent(r)}>
                  <p className="font-medium text-sm">{r.fileName}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {r.targetRole} · {new Date(r.createdAt).toLocaleDateString()}
                  </p>
                </button>
                <span className="font-display font-bold">{r.atsScore}</span>
                <button onClick={() => remove(r._id)} className="text-xs text-red-500 hover:underline">
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
