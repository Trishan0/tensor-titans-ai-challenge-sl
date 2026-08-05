import Link from "next/link";
import { FileText, CheckCircle2, AlertTriangle, History } from "lucide-react";
import { StatCard } from "@/components/common/StatCard";
import { ActivityItem, scoreToStatus } from "@/components/common/ActivityItem";
import TrendAreaChart from "@/components/insights/TrendAreaChart";
import { createClient } from "@/lib/supabase/server";
import type { ComplianceReport } from "@/types";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data = [] } = await supabase.from("analyses").select("id, overall_score, created_at, report, products(name)").order("created_at", { ascending: false }).limit(100);
  const rows = data || [];
  const average = rows.length ? Math.round(rows.reduce((sum, row) => sum + row.overall_score, 0) / rows.length) : 0;
  const pending = rows.reduce((sum, row) => sum + ((row.report as ComplianceReport)?.missingRequirements?.length || 0), 0);
  const monthly = new Map<string, { total: number; count: number }>();
  [...rows].reverse().forEach((row) => {
    const month = new Date(row.created_at).toLocaleDateString("en", { month: "short" });
    const current = monthly.get(month) || { total: 0, count: 0 };
    monthly.set(month, { total: current.total + row.overall_score, count: current.count + 1 });
  });
  const trend = [...monthly.entries()].slice(-6).map(([month, value]) => ({ month, score: Math.round(value.total / value.count) }));

  return <div className="mx-auto max-w-7xl p-8">
    <div className="mb-8"><span className="mb-1 block text-[10px] font-bold uppercase tracking-widest text-slate-400">Overview</span><h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100">Dashboard</h2><p className="mt-1 text-sm text-slate-500">Your private analysis metrics and recent activity.</p></div>
    <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-3">
      <StatCard title="Total Analyzed" value={String(rows.length)} trend="Current workspace" icon={FileText} subtext="Saved product analyses" />
      <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"><div className="mb-4 flex justify-between"><h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Avg Readiness</h3><CheckCircle2 className="h-5 w-5 text-emerald-500" /></div><span className="text-3xl font-bold">{average}%</span><div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-full rounded-full bg-emerald-500" style={{ width: `${average}%` }} /></div></div>
      <div className="rounded-lg border border-l-4 border-slate-200 border-l-amber-500 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"><div className="mb-4 flex justify-between"><h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Open Gaps</h3><AlertTriangle className="h-5 w-5 text-amber-500" /></div><span className="text-3xl font-bold">{pending}</span><p className="mt-2 text-xs text-amber-600">Preliminary actions to review</p></div>
    </div>
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-2"><h3 className="text-lg font-bold">Readiness Trends</h3><p className="mb-8 text-xs text-slate-400">Average of your saved analyses</p>{trend.length ? <TrendAreaChart data={trend} /> : <div className="flex h-64 items-center justify-center text-sm text-slate-400">Your trend appears after the first analysis.</div>}</div>
      <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"><div className="mb-6 flex justify-between"><h3 className="text-lg font-bold">Recent Activity</h3>{rows[0] && <Link href={`/results/${rows[0].id}`} className="text-xs font-bold text-emerald-600">View Latest</Link>}</div><div className="space-y-1">{rows.slice(0, 5).map((row) => { const product = Array.isArray(row.products) ? row.products[0] : row.products; return <ActivityItem key={row.id} title={product?.name || "Unnamed product"} batch={row.id.slice(0, 8).toUpperCase()} date={new Date(row.created_at).toLocaleDateString("en-GB", { month: "short", day: "numeric" })} status={scoreToStatus(row.overall_score)} href={`/results/${row.id}`} />; })}{!rows.length && <p className="py-8 text-center text-sm text-slate-400">No analyses yet.</p>}</div><Link href="/archives" className="mt-6 flex w-full items-center justify-center gap-2 rounded border-2 border-dashed border-slate-200 py-3 text-xs font-bold text-slate-600"><History className="h-3.5 w-3.5" />View Full Archive</Link></div>
    </div>
  </div>;
}
