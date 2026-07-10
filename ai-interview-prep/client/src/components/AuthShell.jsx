import { useTheme } from '../context/ThemeContext';

// Shared frame for login / register / password pages
export default function AuthShell({ title, subtitle, children }) {
  const { dark, toggle } = useTheme();
  return (
    <div className="min-h-screen grid place-items-center px-4 relative">
      <button
        onClick={toggle}
        className="btn-ghost !px-2.5 !py-1.5 absolute top-4 right-4"
        aria-label="Toggle dark mode"
      >
        {dark ? '☀️' : '🌙'}
      </button>
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <span className="font-display font-bold text-2xl tracking-tight">
            Interview<span className="text-brand-500">Prep</span>
          </span>
          <h1 className="text-xl font-semibold mt-4">{title}</h1>
          {subtitle && <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{subtitle}</p>}
        </div>
        <div className="card">{children}</div>
      </div>
    </div>
  );
}
