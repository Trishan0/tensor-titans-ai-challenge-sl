import { ArrowUpRight } from "lucide-react";

export function StatCard({
  title,
  value,
  subtext,
  icon: Icon,
  trend,
}: {
  title: string;
  value: string;
  subtext?: string;
  icon: React.ElementType;
  trend?: string;
}) {
  return (
    <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
      <div className="mb-4 flex items-start justify-between">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {title}
        </h3>
        <div className="rounded-md bg-slate-50 dark:bg-slate-800 p-2">
          <Icon className="h-5 w-5 text-slate-400 dark:text-slate-500" />
        </div>
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-bold text-slate-900 dark:text-slate-100">{value}</span>
        {trend && (
          <span className="flex items-center gap-0.5 text-xs font-medium text-emerald-600 dark:text-emerald-500">
            <ArrowUpRight className="h-3 w-3" />
            {trend}
          </span>
        )}
      </div>
      {subtext && <p className="mt-2 text-xs text-slate-400 dark:text-slate-500">{subtext}</p>}
    </div>
  );
}
