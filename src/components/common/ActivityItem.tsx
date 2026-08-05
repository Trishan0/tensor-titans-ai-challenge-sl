import Link from "next/link";

type Status = "Ready" | "In Progress" | "Gaps Detected";

const statusStyles: Record<Status, string> = {
  Ready: "bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-950 dark:text-emerald-400 dark:border-emerald-900",
  "In Progress": "bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-950 dark:text-amber-400 dark:border-amber-900",
  "Gaps Detected": "bg-rose-50 text-rose-700 border-rose-100 dark:bg-rose-950 dark:text-rose-400 dark:border-rose-900",
};

export function scoreToStatus(score: number): Status {
  if (score >= 80) return "Ready";
  if (score >= 50) return "In Progress";
  return "Gaps Detected";
}

export function ActivityItem({
  title,
  batch,
  date,
  status,
  href,
}: {
  title: string;
  batch: string;
  date: string;
  status: Status;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="group -mx-2 flex items-center justify-between rounded-md border-b border-slate-100 dark:border-slate-800 px-2 py-4 transition-colors last:border-0 hover:bg-slate-50 dark:hover:bg-slate-800/50"
    >
      <div className="flex flex-col gap-1">
        <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">{title}</span>
        <span className="text-xs text-slate-400 dark:text-slate-500">Batch {batch}</span>
      </div>
      <div className="flex flex-col items-end gap-2">
        <span className="text-[10px] font-medium uppercase text-slate-400 dark:text-slate-500">
          {date}
        </span>
        <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${statusStyles[status]}`}>
          {status}
        </span>
      </div>
    </Link>
  );
}
