export default function Alert({ type = 'error', children }) {
  if (!children) return null;
  const styles =
    type === 'error'
      ? 'bg-red-50 text-red-700 border-red-200 dark:bg-red-950/40 dark:text-red-300 dark:border-red-900'
      : 'bg-green-50 text-green-700 border-green-200 dark:bg-green-950/40 dark:text-green-300 dark:border-green-900';
  return <div className={`border rounded-xl px-4 py-3 text-sm ${styles}`}>{children}</div>;
}
