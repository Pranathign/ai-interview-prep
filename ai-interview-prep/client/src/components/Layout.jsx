import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: '◧' },
  { to: '/resume', label: 'Resume & ATS', icon: '⎘' },
  { to: '/interview', label: 'Mock Interview', icon: '🎙' },
  { to: '/history', label: 'History', icon: '≡' },
  { to: '/progress', label: 'Progress', icon: '↗' },
];

export default function Layout() {
  const { user, logout } = useAuth();
  const { dark, toggle } = useTheme();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const nav = [...links, ...(user?.role === 'admin' ? [{ to: '/admin', label: 'Admin', icon: '⚙' }] : [])];

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
      isActive
        ? 'bg-brand-500 text-white'
        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-edge/60'
    }`;

  const sidebar = (
    <nav className="flex flex-col gap-1.5 p-4">
      {nav.map((l) => (
        <NavLink key={l.to} to={l.to} className={linkClass} onClick={() => setOpen(false)}>
          <span aria-hidden>{l.icon}</span> {l.label}
        </NavLink>
      ))}
    </nav>
  );

  return (
    <div className="min-h-screen">
      {/* Top bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-edge bg-white/80 dark:bg-night/80 backdrop-blur">
        <div className="flex items-center justify-between px-4 md:px-6 h-14">
          <div className="flex items-center gap-3">
            <button
              className="md:hidden btn-ghost !px-2.5 !py-1.5"
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              ☰
            </button>
            <span className="font-display font-bold text-lg tracking-tight">
              Interview<span className="text-brand-500">Prep</span>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={toggle} className="btn-ghost !px-2.5 !py-1.5" aria-label="Toggle dark mode">
              {dark ? '☀️' : '🌙'}
            </button>
            <span className="hidden sm:block text-sm text-slate-500 dark:text-slate-400">
              {user?.name}
            </span>
            <button
              onClick={() => {
                logout();
                navigate('/login');
              }}
              className="btn-ghost !py-1.5 text-sm"
            >
              Log out
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar - desktop */}
        <aside className="hidden md:block w-60 shrink-0 border-r border-slate-200 dark:border-edge min-h-[calc(100vh-3.5rem)]">
          {sidebar}
        </aside>
        {/* Sidebar - mobile drawer */}
        {open && (
          <div className="md:hidden fixed inset-0 z-20 pt-14" onClick={() => setOpen(false)}>
            <div className="absolute inset-0 bg-black/40" />
            <div
              className="relative w-64 h-full bg-white dark:bg-panel"
              onClick={(e) => e.stopPropagation()}
            >
              {sidebar}
            </div>
          </div>
        )}
        <main className="flex-1 p-4 md:p-8 max-w-6xl mx-auto w-full">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
