import { AlertTriangle, Info } from "lucide-react";

export type ComplianceGapItem = {
  title: string;
  description: string;
  severity: "error" | "warning";
};

const styles = {
  error: {
    bg: "bg-rose-50 dark:bg-rose-950/30",
    border: "border-rose-100 dark:border-rose-900/40",
    iconBg: "bg-rose-100 dark:bg-rose-900/60",
    iconColor: "text-rose-600 dark:text-rose-400",
    icon: AlertTriangle,
  },
  warning: {
    bg: "bg-amber-50 dark:bg-amber-950/30",
    border: "border-amber-100 dark:border-amber-900/40",
    iconBg: "bg-amber-100 dark:bg-amber-900/60",
    iconColor: "text-amber-600 dark:text-amber-400",
    icon: Info,
  },
};

export default function ComplianceGap({ title, description, severity }: ComplianceGapItem) {
  const current = styles[severity];
  const Icon = current.icon;

  return (
    <div className={`flex gap-4 rounded-lg border p-5 ${current.bg} ${current.border}`}>
      <div
        className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full ${current.iconBg}`}
      >
        <Icon className={`h-5 w-5 ${current.iconColor}`} />
      </div>
      <div>
        <h4 className="mb-1 text-sm font-bold text-slate-900 dark:text-slate-100">{title}</h4>
        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{description}</p>
      </div>
    </div>
  );
}
