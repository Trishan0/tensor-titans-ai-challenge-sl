import { getIndustryInsightSummary } from '@/lib/insights/tracker';
import { InsightsDashboard } from '@/components/insights/InsightsDashboard';
import { BarChart3 } from 'lucide-react';

export default async function DashboardPage() {
  const insights = await getIndustryInsightSummary();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black text-slate-100 flex items-center gap-3">
          <BarChart3 className="w-8 h-8 text-emerald-400" />
          Sri Lankan SME Export Compliance Dashboard
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Anonymous aggregate metrics surfacing the most frequent documentation gaps and export hurdles across Sri Lankan SME sectors.
        </p>
      </div>

      <InsightsDashboard insights={insights} />
    </div>
  );
}
