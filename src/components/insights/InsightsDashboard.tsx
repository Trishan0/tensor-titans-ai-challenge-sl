'use client';

import { IndustryInsightSummary } from '@/types';
import { TrendingDown, Users, AlertTriangle } from 'lucide-react';

export function InsightsDashboard({ insights }: { insights: IndustryInsightSummary }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <span className="text-xs font-medium text-slate-400">Total Analyzed SME Products</span>
          <p className="text-3xl font-black text-emerald-400 mt-2">{insights.totalAnalyzedProducts}</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <span className="text-xs font-medium text-slate-400">National Average Compliance Score</span>
          <p className="text-3xl font-black text-teal-400 mt-2">{insights.averageComplianceScore}%</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <span className="text-xs font-medium text-slate-400">Primary Sector Analyzed</span>
          <p className="text-3xl font-black text-amber-400 mt-2">Spices & Garments</p>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <h3 className="text-lg font-bold text-slate-100 mb-4 flex items-center gap-2">
          <TrendingDown className="w-5 h-5 text-rose-400" />
          Most Common SME Compliance Failures in Sri Lanka
        </h3>

        <div className="space-y-4">
          {insights.topMissingRequirements.map((issue) => (
            <div key={issue.issueId} className="bg-slate-950 p-4 rounded-xl border border-slate-800">
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold text-slate-200 text-sm">{issue.issueTitle}</span>
                <span className="text-xs font-bold text-rose-400">{issue.occurrencePercentage}% of uploads</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-rose-500 to-amber-500 h-2 rounded-full"
                  style={{ width: `${issue.occurrencePercentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
