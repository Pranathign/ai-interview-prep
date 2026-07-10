import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';
import Loader from '../components/Loader';

export default function History() {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/interviews')
      .then((res) => setInterviews(res.data.interviews))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Interview history</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          Every interview you've taken, newest first.
        </p>
      </div>

      {interviews.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-slate-500 dark:text-slate-400">No interviews yet.</p>
          <Link to="/interview" className="btn-primary mt-4">Take your first interview</Link>
        </div>
      ) : (
        <div className="card !p-0 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-edge">
                <th className="px-5 py-3 font-medium">Date</th>
                <th className="px-5 py-3 font-medium">Type</th>
                <th className="px-5 py-3 font-medium">Role</th>
                <th className="px-5 py-3 font-medium">Score</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-edge">
              {interviews.map((i) => (
                <tr key={i._id}>
                  <td className="px-5 py-3 whitespace-nowrap">{new Date(i.createdAt).toLocaleDateString()}</td>
                  <td className="px-5 py-3">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      i.type === 'hr'
                        ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300'
                        : 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300'
                    }`}>
                      {i.type === 'hr' ? 'HR' : 'Technical'}
                    </span>
                  </td>
                  <td className="px-5 py-3">{i.role}</td>
                  <td className="px-5 py-3 font-display font-bold">
                    {i.status === 'completed' ? i.overallScore : '—'}
                  </td>
                  <td className="px-5 py-3">
                    <span className={`text-xs ${i.status === 'completed' ? 'text-green-500' : 'text-amber-500'}`}>
                      {i.status === 'completed' ? 'Completed' : 'In progress'}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right">
                    {i.status === 'completed' && (
                      <Link to={`/feedback/${i._id}`} className="text-brand-500 hover:underline">
                        View feedback
                      </Link>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
