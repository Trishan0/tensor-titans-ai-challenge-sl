import { Check } from "lucide-react";

export default function StepIndicator({
  step,
  label,
  active,
  completed,
}: {
  step: string;
  label: string;
  active?: boolean;
  completed?: boolean;
}) {
  return (
    <div className="relative flex flex-1 flex-col items-center gap-2">
      <div
        className={`z-10 flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold transition-colors ${
          active
            ? "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900"
            : completed
            ? "bg-emerald-500 text-white"
            : "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500"
        }`}
      >
        {completed ? <Check className="h-5 w-5" /> : step}
      </div>
      <span
        className={`text-xs font-bold uppercase tracking-wider ${
          active ? "text-slate-900 dark:text-slate-100" : "text-slate-400 dark:text-slate-500"
        }`}
      >
        {label}
      </span>
    </div>
  );
}
