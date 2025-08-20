function StatusBar({ step, maxSteps, timeLeft, score }) {
  return (
    <div className="flex flex-wrap gap-4 justify-center items-center my-4 text-sm sm:text-base">
      <div className="px-3 py-1 rounded bg-slate-100">Lives: {Math.max(0, maxSteps - step)}</div>
      <div className="px-3 py-1 rounded bg-slate-100">Mistakes: {step}/{maxSteps}</div>
      <div className="px-3 py-1 rounded bg-slate-100">Time: {timeLeft}s</div>
      <div className="px-3 py-1 rounded bg-slate-100">Score: {score}</div>
    </div>
  );
}
export default StatusBar;