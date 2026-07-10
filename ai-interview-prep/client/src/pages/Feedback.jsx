import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../api/client';
import ScoreRing from '../components/ScoreRing';
import Loader from '../components/Loader';

export default function Feedback() {
  const { id } = useParams();
  const [interview, setInterview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/interviews/${id}`)
      .then((res) => setInterview(res.data.interview))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader />;
  if (!interview) return <p>Interview not found.</p>;

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400">
          {interview.type === 'hr' ? 'HR interview' : 'Technical interview'} · {interview.role} ·{' '}
          {new Date(interview.createdAt).toLocaleString()}
        </p>
        <h1 className="text-2xl font-semibold mt-1">Interview feedback</h1>
      </div>

      <div className="card flex flex-col sm:flex-row gap-6 items-center">
        <ScoreRing score={interview.overallScore ?? 0} label="Overall score" />
        <div className="flex-1">
          <p className="leading-relaxed">{interview.overallFeedback}</p>
          {interview.improvementAreas?.length > 0 && (
            <div className="mt-4">
              <h4 className="font-semibold text-sm mb-2">Focus on next:</h4>
              <div className="flex flex-wrap gap-2">
                {interview.improvementAreas.map((a, i) => (
                  <span key={i} className="text-xs px-2.5 py-1 rounded-full border border-brand-400 text-brand-600 dark:text-brand-400">
                    {a}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="space-y-4">
        {interview.questions.map((q, i) => (
          <div key={i} className="card space-y-3">
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-semibold">Q{i + 1}. {q.question}</h3>
              <span className={`shrink-0 font-display font-bold text-lg ${
                q.score >= 7 ? 'text-green-500' : q.score >= 4 ? 'text-amber-500' : 'text-red-500'
              }`}>
                {q.score ?? 0}/10
              </span>
            </div>
            <div className="text-sm">
              <p className="text-slate-500 dark:text-slate-400 mb-1 font-medium">Your answer</p>
              <p className="whitespace-pre-wrap">{q.answer || '(no answer given)'}</p>
            </div>
            <div className="text-sm border-l-2 border-brand-500 pl-3">
              <p className="text-slate-500 dark:text-slate-400 mb-1 font-medium">AI feedback</p>
              <p>{q.feedback}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-3">
        <Link to="/interview" className="btn-primary">Practice again</Link>
        <Link to="/history" className="btn-ghost">View history</Link>
      </div>
    </div>
  );
}
