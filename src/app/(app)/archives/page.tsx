import { History } from "lucide-react";
import { ActivityItem, scoreToStatus } from "@/components/common/ActivityItem";
import { createClient } from "@/lib/supabase/server";

export default async function ArchivesPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const q = (await searchParams).q?.trim() || "";
  const supabase = await createClient();
  let query = supabase.from("analyses").select("id, overall_score, created_at, products!inner(name, category)").order("created_at", { ascending: false }).limit(100);
  if (q) query = query.ilike("products.name", `%${q.replace(/[%_]/g, "")}%`);
  const { data = [] } = await query;
  return <div className="mx-auto max-w-7xl p-8">
    <div className="mb-8"><span className="mb-1 block text-[10px] font-bold uppercase tracking-widest text-slate-400">Records</span><h2 className="flex items-center gap-2 text-3xl font-bold"><History className="h-7 w-7 text-emerald-500" />Compliance Archives</h2><p className="mt-1 text-sm text-slate-500">Your private historical analysis trail.</p></div>
    <form className="mb-4"><input name="q" defaultValue={q} placeholder="Search product name…" className="w-full max-w-sm rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm dark:border-slate-800 dark:bg-slate-900" /></form>
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"><div className="space-y-1">{(data || []).map((row) => { const product = Array.isArray(row.products) ? row.products[0] : row.products; return <ActivityItem key={row.id} title={product?.name || "Unnamed product"} batch={row.id.slice(0, 8).toUpperCase()} date={new Date(row.created_at).toLocaleDateString("en-GB", { month: "short", day: "numeric", year: "numeric" })} status={scoreToStatus(row.overall_score)} href={`/results/${row.id}`} />; })}{!data?.length && <p className="py-12 text-center text-sm text-slate-400">{q ? "No matching analyses." : "No saved analyses yet."}</p>}</div></div>
  </div>;
}
