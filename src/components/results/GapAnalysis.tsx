import { MissingRequirement } from '@/types';
import { AlertTriangle, CheckCircle } from 'lucide-react';

export function GapAnalysis({ gaps }: { gaps: MissingRequirement[] }) {
  if (gaps.length === 0) {
    return (
      <div className="bg-emerald-950/40 border border-emerald-800/50 rounded-2xl p-6 text-center">
        <CheckCircle className="w-10 h-10 text-emerald-400 mx-auto mb-2" />
        <h4 className="text-lg font-bold text-emerald-200">No gaps detected in available evidence</h4>
        <p className="text-sm text-emerald-300/80 mt-1">
          No critical documentation or labeling gaps found against Sri Lankan export standards!
        </p>
      </div>
    );
  }

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 backdrop-blur">
      <h3 className="text-lg font-bold text-slate-100 mb-4 flex items-center gap-2">
        <AlertTriangle className="w-5 h-5 text-amber-400" />
        Identified Compliance & Document Gaps ({gaps.length})
      </h3>

      <div className="space-y-4">
        {gaps.map((gap) => (
          <div key={gap.id} className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-sm">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-rose-300">{gap.title}</span>
              <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-400 font-mono">
                {gap.governingBody}
              </span>
            </div>
            <p className="text-slate-400 mt-1">{gap.description}</p>
            <div className="mt-3 text-xs bg-slate-900 p-2.5 rounded-lg border border-slate-800 text-emerald-300 font-medium">
              💡 <span className="font-semibold">Action Required:</span> {gap.remediationStep}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
