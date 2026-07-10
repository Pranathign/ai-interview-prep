import { useEffect, useState } from 'react';
import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid,
} from 'recharts';
import api from '../api/client';
import ScoreRing from '../components/ScoreRing';
import Loader from '../components/Loader';

export default function Progress() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/interviews/progress')
      .then((res) => setData(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  const timeline = (data?.timeline || []).map((t, i) => ({
    name: `#${i + 1}`,
    score: t.score,
    label: `${t.type === 'hr' ? 'HR' : 'Tech'} · ${t.role}`,
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Your progress</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          Scores across all completed interviews.
        </p>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <div className="card flex justify-center"><ScoreRing score={data.averageScore} label="Average" size={110} /></div>
        <div className="card flex justify-center"><ScoreRing score={data.hrAverage} label="HR average" size={110} /></div>
        <div className="card flex justify-center"><ScoreRing score={data.technicalAverage} label="Technical average" size={110} /></div>
      </div>

      <div className="card">
        <h3 className="font-semibold mb-4">Score over time</h3>
        {timeline.length < 2 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400 py-8 text-center">
            Complete at least 2 interviews to see your trend.
          </p>
        ) : (
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={timeline} margin={{ top: 8, right: 8, bottom: 0, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
                <Tooltip
                  formatter={(v) => [v, 'Score']}
                  labelFormatter={(l, payload) => payload?.[0]?.payload?.label || l}
                />
                <Line type="monotone" dataKey="score" stroke="#5b5bd6" strokeWidth={2.5} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      <div className="card flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">Interviews completed</p>
          <p className="font-display font-bold text-2xl">{data.totalCompleted}</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-slate-500 dark:text-slate-400">Best score</p>
          <p className="font-display font-bold text-2xl">{data.bestScore}</p>
        </div>
      </div>
    </div>
  );
}
