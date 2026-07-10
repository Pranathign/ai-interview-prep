import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';
import ScoreRing from '../components/ScoreRing';
import Loader from '../components/Loader';

export default function Dashboard() {
  const { user } = useAuth();
  const [progress, setProgress] = useState(null);
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.get('/interviews/progress'), api.get('/resumes')])
      .then(([p, r]) => {
        setProgress(p.data);
        setResumes(r.data.resumes);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  const latestResume = resumes[0];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Hi, {user?.name?.split(' ')[0]} 👋</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          Pick up where you left off, or start something new.
        </p>
      </div>

      {/* Quick actions */}
      <div className="grid sm:grid-cols-3 gap-4">
        <Link to="/interview?type=hr" className="card hover:border-brand-400 transition-colors">
          <p className="text-2xl">🗣️</p>
          <h3 className="font-semibold mt-2">HR Interview</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Practice behavioral questions with AI feedback.
          </p>
        </Link>
        <Link to="/interview?type=technical" className="card hover:border-brand-400 transition-colors">
          <p className="text-2xl">💻</p>
          <h3 className="font-semibold mt-2">Technical Interview</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Role-specific technical questions, scored per answer.
          </p>
        </Link>
        <Link to="/resume" className="card hover:border-brand-400 transition-colors">
          <p className="text-2xl">📄</p>
          <h3 className="font-semibold mt-2">Analyze Resume</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Upload a PDF and get your ATS score instantly.
          </p>
        </Link>
      </div>

      {/* Snapshot */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="card flex items-center justify-center">
          <ScoreRing score={progress?.averageScore ?? 0} label="Avg interview score" />
        </div>
        <div className="card flex items-center justify-center">
          <ScoreRing score={latestResume?.atsScore ?? 0} label="Latest ATS score" />
        </div>
        <div className="card flex flex-col justify-center gap-3">
          <div className="flex justify-between">
            <span className="text-sm text-slate-500 dark:text-slate-400">Interviews completed</span>
            <span className="font-semibold">{progress?.totalCompleted ?? 0}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-slate-500 dark:text-slate-400">Best score</span>
            <span className="font-semibold">{progress?.bestScore ?? 0}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-slate-500 dark:text-slate-400">Resumes analyzed</span>
            <span className="font-semibold">{resumes.length}</span>
          </div>
          <Link to="/progress" className="text-sm text-brand-500 hover:underline">
            View full progress →
          </Link>
        </div>
      </div>
    </div>
  );
}
