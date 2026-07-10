// Signature element: score shown as a conic-gradient ring, used everywhere a score appears.
export default function ScoreRing({ score = 0, size = 120, label = 'Score' }) {
  const color = score >= 75 ? '#22c55e' : score >= 50 ? '#f59e0b' : '#ef4444';
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="rounded-full grid place-items-center"
        style={{
          width: size,
          height: size,
          background: `conic-gradient(${color} ${score * 3.6}deg, rgba(120,120,140,0.18) 0deg)`,
        }}
      >
        <div
          className="rounded-full grid place-items-center bg-white dark:bg-panel"
          style={{ width: size - 18, height: size - 18 }}
        >
          <span className="font-display font-bold" style={{ fontSize: size / 3.4, color }}>
            {score}
          </span>
        </div>
      </div>
      <span className="text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400">
        {label}
      </span>
    </div>
  );
}
