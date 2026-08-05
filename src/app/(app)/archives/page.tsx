import { History, FileText, Search, Filter } from "lucide-react";
import { ActivityItem, scoreToStatus } from "@/components/common/ActivityItem";

const archiveBatches = [
  {
    id: "demo-001",
    productName: "Ceylon Cinnamon Alba Grade",
    batchId: "CIN-2026-04",
    createdAt: "2026-08-01",
    complianceScore: 82,
  },
  {
    id: "demo-002",
    productName: "Handwoven Batik Table Runner",
    batchId: "BAT-2026-12",
    createdAt: "2026-07-28",
    complianceScore: 65,
  },
  {
    id: "demo-003",
    productName: "Organic Virgin Coconut Oil",
    batchId: "VCO-2026-09",
    createdAt: "2026-07-25",
    complianceScore: 91,
  },
  {
    id: "demo-004",
    productName: "Pure Ceylon Black Tea OP1",
    batchId: "TEA-2026-01",
    createdAt: "2026-07-10",
    complianceScore: 88,
  },
  {
    id: "demo-005",
    productName: "Traditional Wooden Elephant Craft",
    batchId: "WOD-2026-03",
    createdAt: "2026-06-22",
    complianceScore: 78,
  },
  {
    id: "demo-006",
    productName: "Ceylon Cardamom Whole Pods",
    batchId: "CAR-2026-02",
    createdAt: "2026-06-15",
    complianceScore: 94,
  },
];

export default function ArchivesPage() {
  return (
    <div className="mx-auto max-w-7xl p-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="mb-1 block text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
            Records
          </span>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <History className="h-7 w-7 text-emerald-500" />
            Compliance Archives
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Complete historical audit trail of all processed product batches.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Filter archives..."
              className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2 pl-9 pr-3 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none"
            />
          </div>
          <button className="flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-bold text-slate-600 dark:text-slate-300">
            <Filter className="h-3.5 w-3.5" />
            Filter Sector
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
        <div className="space-y-1">
          {archiveBatches.map((u) => (
            <ActivityItem
              key={u.id}
              title={u.productName}
              batch={u.batchId}
              date={new Date(u.createdAt).toLocaleDateString("en-GB", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
              status={scoreToStatus(u.complianceScore)}
              href={`/results/${u.id}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
