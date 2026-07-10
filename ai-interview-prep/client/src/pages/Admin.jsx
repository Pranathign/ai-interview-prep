import { useEffect, useState } from 'react';
import api, { errMsg } from '../api/client';
import Alert from '../components/Alert';
import Loader from '../components/Loader';
import { useAuth } from '../context/AuthContext';

export default function Admin() {
  const { user: me } = useAuth();
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = () =>
    Promise.all([api.get('/admin/stats'), api.get('/admin/users')])
      .then(([s, u]) => {
        setStats(s.data);
        setUsers(u.data.users);
      })
      .catch((err) => setError(errMsg(err)));

  useEffect(() => {
    load().finally(() => setLoading(false));
  }, []);

  const toggleRole = async (u) => {
    try {
      await api.put(`/admin/users/${u._id}/role`, { role: u.role === 'admin' ? 'user' : 'admin' });
      load();
    } catch (err) {
      setError(errMsg(err));
    }
  };

  const removeUser = async (u) => {
    if (!confirm(`Delete ${u.email} and all their data? This cannot be undone.`)) return;
    try {
      await api.delete(`/admin/users/${u._id}`);
      load();
    } catch (err) {
      setError(errMsg(err));
    }
  };

  if (loading) return <Loader />;

  const Stat = ({ label, value }) => (
    <div className="card">
      <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
      <p className="font-display font-bold text-3xl mt-1">{value}</p>
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Admin panel</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Platform overview and user management.</p>
      </div>

      <Alert>{error}</Alert>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Stat label="Total users" value={stats?.users ?? 0} />
        <Stat label="Interviews started" value={stats?.interviews ?? 0} />
        <Stat label="Interviews completed" value={stats?.completedInterviews ?? 0} />
        <Stat label="Resumes analyzed" value={stats?.resumes ?? 0} />
      </div>

      <div className="card !p-0 overflow-x-auto">
        <div className="px-5 py-4 border-b border-slate-200 dark:border-edge">
          <h3 className="font-semibold">Users</h3>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-edge">
              <th className="px-5 py-3 font-medium">Name</th>
              <th className="px-5 py-3 font-medium">Email</th>
              <th className="px-5 py-3 font-medium">Role</th>
              <th className="px-5 py-3 font-medium">Joined</th>
              <th className="px-5 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-edge">
            {users.map((u) => (
              <tr key={u._id}>
                <td className="px-5 py-3">{u.name}</td>
                <td className="px-5 py-3">{u.email}</td>
                <td className="px-5 py-3">
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    u.role === 'admin'
                      ? 'bg-brand-100 text-brand-700 dark:bg-brand-500/20 dark:text-brand-400'
                      : 'bg-slate-100 text-slate-600 dark:bg-edge dark:text-slate-300'
                  }`}>
                    {u.role}
                  </span>
                </td>
                <td className="px-5 py-3 whitespace-nowrap">{new Date(u.createdAt).toLocaleDateString()}</td>
                <td className="px-5 py-3 text-right whitespace-nowrap">
                  {u._id !== me._id && (
                    <>
                      <button onClick={() => toggleRole(u)} className="text-brand-500 hover:underline mr-4">
                        Make {u.role === 'admin' ? 'user' : 'admin'}
                      </button>
                      <button onClick={() => removeUser(u)} className="text-red-500 hover:underline">
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
