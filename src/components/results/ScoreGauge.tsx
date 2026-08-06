export default function ScoreGauge({ score }: { score: number }) {
  const circumference = 2 * Math.PI * 88;
  const offset = circumference - (circumference * score) / 100;
  const color = score >= 80 ? "text-emerald-500" : score >= 50 ? "text-amber-500" : "text-rose-500";
  const badge =
    score >= 80
      ? { label: "High preliminary readiness", classes: "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-100 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300" }
      : score >= 50
      ? { label: "Action Required", classes: "bg-amber-50 dark:bg-amber-950/40 border-amber-100 dark:border-amber-800 text-amber-700 dark:text-amber-300" }
      : { label: "Needs Work", classes: "bg-rose-50 dark:bg-rose-950/40 border-rose-100 dark:border-rose-800 text-rose-700 dark:text-rose-300" };

  return (
    <div className="flex flex-col items-center text-center">
      <h3 className="mb-8 text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
        Readiness Score
      </h3>

      <div className="relative mb-8 h-48 w-48">
        <svg className="h-full w-full -rotate-90 transform">
          <circle
            cx="96"
            cy="96"
            r="88"
            stroke="currentColor"
            strokeWidth="12"
            fill="transparent"
            className="text-slate-100 dark:text-slate-800"
          />
          <circle
            cx="96"
            cy="96"
            r="88"
            stroke="currentColor"
            strokeWidth="12"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className={`${color} transition-all duration-1000`}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-5xl font-black text-slate-900 dark:text-slate-100">
            {score}
            <span className="text-2xl font-bold">%</span>
          </span>
        </div>
      </div>

      <div
        className={`mb-6 inline-flex items-center gap-2 rounded-full border px-3 py-1 ${badge.classes}`}
      >
        <div className="h-2 w-2 rounded-full bg-current" />
        <span className="text-[10px] font-bold uppercase">{badge.label}</span>
      </div>

      <p className="max-w-[240px] text-sm leading-relaxed text-slate-500 dark:text-slate-400">
        {score >= 80
          ? "This product meets primary export standards."
          : "Product meets primary standards, but documentation gaps exist."}
      </p>
    </div>
  );
}
