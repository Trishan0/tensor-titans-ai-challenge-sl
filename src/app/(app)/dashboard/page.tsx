"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FileText,
  CheckCircle2,
  AlertTriangle,
  History,
} from "lucide-react";
import { StatCard } from "@/components/common/StatCard";
import { ActivityItem, scoreToStatus } from "@/components/common/ActivityItem";
import TrendAreaChart from "@/components/insights/TrendAreaChart";

const trend6Months = [
  { month: "Jan", score: 68 },
  { month: "Feb", score: 72 },
  { month: "Mar", score: 70 },
  { month: "Apr", score: 75 },
  { month: "May", score: 74 },
  { month: "Jun", score: 82 },
];

const trend12Months = [
  { month: "Jul", score: 60 },
  { month: "Aug", score: 62 },
  { month: "Sep", score: 65 },
  { month: "Oct", score: 64 },
  { month: "Nov", score: 67 },
  { month: "Dec", score: 70 },
  { month: "Jan", score: 68 },
  { month: "Feb", score: 72 },
  { month: "Mar", score: 70 },
  { month: "Apr", score: 75 },
  { month: "May", score: 74 },
  { month: "Jun", score: 82 },
];

const initialUploads = [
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
];

const archivedUploads = [
  ...initialUploads,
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
];

export default function DashboardPage() {
  const [timeframe, setTimeframe] = useState<"6" | "12">("6");
  const [showFullArchive, setShowFullArchive] = useState(false);

  const activeTrendData = timeframe === "6" ? trend6Months : trend12Months;
  const displayedUploads = showFullArchive ? archivedUploads : initialUploads;

  return (
    <div className="mx-auto max-w-7xl p-8">
      {/* Page Title */}
      <div className="mb-8">
        <span className="mb-1 block text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
          Overview
        </span>
        <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100">Dashboard</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Monitor compliance metrics and recent analysis activity.
        </p>
      </div>

      {/* Key Metrics Grid */}
      <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        <StatCard
          title="Total Analyzed"
          value="142"
          trend="+12% this month"
          icon={FileText}
          subtext="Successfully processed batches"
        />

        {/* Avg Readiness card */}
        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
          <div className="mb-4 flex items-start justify-between">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Avg Readiness
            </h3>
            <div className="rounded-md bg-slate-50 dark:bg-slate-800 p-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-500" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-slate-900 dark:text-slate-100">
              78%
            </span>
          </div>
          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-emerald-500"
              style={{ width: "78%" }}
            />
          </div>
        </div>

        {/* Pending Actions card */}
        <div className="rounded-lg border border-l-4 border-slate-200 dark:border-slate-800 border-l-amber-500 bg-white dark:bg-slate-900 p-6 shadow-sm">
          <div className="mb-4 flex items-start justify-between">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Pending Actions
            </h3>
            <div className="rounded-md bg-amber-50 dark:bg-amber-950 p-2">
              <AlertTriangle className="h-5 w-5 text-amber-500" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-slate-900 dark:text-slate-100">
              5
            </span>
          </div>
          <p className="mt-2 text-xs font-medium text-amber-600 dark:text-amber-500">
            Requires immediate attention
          </p>
        </div>
      </div>

      {/* Chart + Activity Row */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Compliance Trends Chart */}
        <div className="flex h-full flex-col rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm lg:col-span-2">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                Compliance Trends
              </h3>
              <p className="text-xs text-slate-400 dark:text-slate-500">
                Readiness score aggregation over time
              </p>
            </div>
            <select
              value={timeframe}
              onChange={(e) => setTimeframe(e.target.value as "6" | "12")}
              className="rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 focus:outline-none cursor-pointer"
            >
              <option value="6">Last 6 Months</option>
              <option value="12">Last 12 Months</option>
            </select>
          </div>

          <TrendAreaChart data={activeTrendData} />
        </div>

        {/* Recent Activity */}
        <div className="h-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                Recent Activity
              </h3>
              <Link
                href="/results/demo-001"
                className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                View Latest
              </Link>
            </div>

            <div className="space-y-1">
              {displayedUploads.map((u) => (
                <ActivityItem
                  key={u.id}
                  title={u.productName}
                  batch={u.batchId}
                  date={new Date(u.createdAt).toLocaleDateString("en-GB", {
                    month: "short",
                    day: "numeric",
                  })}
                  status={scoreToStatus(u.complianceScore)}
                  href={`/results/${u.id}`}
                />
              ))}
            </div>
          </div>

          <button
            onClick={() => setShowFullArchive(!showFullArchive)}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded border-2 border-dashed border-slate-200 dark:border-slate-700 py-3 text-xs font-bold text-slate-600 dark:text-slate-400 transition-all hover:border-slate-400 dark:hover:border-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800/40"
          >
            <History className="h-3.5 w-3.5" />
            {showFullArchive ? "Collapse Archive" : "View Full Archive"}
          </button>
        </div>
      </div>
    </div>
  );
}
