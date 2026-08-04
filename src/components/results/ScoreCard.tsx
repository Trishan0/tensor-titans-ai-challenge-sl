import { ComplianceReport } from '@/types';
import { Award, AlertCircle, CheckCircle2 } from 'lucide-react';

export function ScoreCard({ report }: { report: ComplianceReport }) {
  const getBadgeColor = () => {
    if (report.overallScore >= 85) return 'bg-emerald-950/60 text-emerald-300 border-emerald-500';
    if (report.overallScore >= 50) return 'bg-amber-950/60 text-amber-300 border-amber-500';
    return 'bg-rose-950/60 text-rose-300 border-rose-500';
  };

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="relative flex items-center justify-center w-24 h-24 rounded-2xl bg-slate-950 border border-slate-800">
            <span className="text-3xl font-black text-emerald-400">{report.overallScore}%</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-bold text-slate-100">Export Readiness Score</h3>
              <span className={`px-3 py-1 text-xs font-semibold rounded-full border ${getBadgeColor()}`}>
                {report.status.replace('_', ' ').toUpperCase()}
              </span>
            </div>
            <p className="text-sm text-slate-400 mt-1">
              Passed {report.passedRulesCount} of {report.totalRulesCount} SLSI & EDB documentation rules
            </p>
          </div>
        </div>

        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-right md:min-w-[200px]">
          <span className="text-xs text-slate-400 block font-medium">Recommended HS Code</span>
          <span className="text-lg font-mono font-bold text-emerald-400">{report.recommendedHsCode}</span>
        </div>
      </div>
    </div>
  );
}
