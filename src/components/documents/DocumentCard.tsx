"use client";

import { useState } from "react";
import {
  Loader2,
  Check,
  Download,
  FileCheck2,
  FileText,
  Receipt,
} from "lucide-react";

type IconName = "fileText" | "fileCheck" | "receipt" | "download";

const ICONS: Record<IconName, React.ElementType> = {
  fileText: FileText,
  fileCheck: FileCheck2,
  receipt: Receipt,
  download: Download,
};

export default function DocumentCard({
  iconName,
  title,
  status,
  description,
  actionLabel,
  actionIconName,
  href,
}: {
  iconName: IconName;
  title: string;
  status: "Ready" | "Draft";
  description: string;
  actionLabel: string;
  actionIconName: IconName;
  href: string;
}) {
  const Icon = ICONS[iconName];
  const ActionIcon = ICONS[actionIconName];
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = (e: React.MouseEvent) => {
    e.preventDefault();
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      setDownloaded(true);
      // Trigger API endpoint for PDF generation
      window.open(href, "_blank");
      setTimeout(() => setDownloaded(false), 3000);
    }, 800);
  };

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
      <div className="flex-1 p-5">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded bg-slate-50 dark:bg-slate-800">
            <Icon className="h-5 w-5 text-slate-400 dark:text-slate-500" />
          </div>
          <span
            className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${
              status === "Ready"
                ? "border-emerald-100 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400"
                : "border-amber-100 dark:border-amber-900 bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-400"
            }`}
          >
            {status}
          </span>
        </div>
        <h4 className="mb-2 text-sm font-bold text-slate-900 dark:text-slate-100">{title}</h4>
        <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
          {description}
        </p>
      </div>
      <button
        onClick={handleDownload}
        disabled={downloading}
        className="flex w-full items-center justify-center gap-2 border-t border-slate-100 dark:border-slate-800 py-3 text-xs font-bold text-slate-900 dark:text-slate-100 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-60"
      >
        {downloading ? (
          <>
            <Loader2 className="h-3.5 w-3.5 animate-spin text-emerald-500" />
            Generating PDF...
          </>
        ) : downloaded ? (
          <>
            <Check className="h-3.5 w-3.5 text-emerald-500" />
            PDF Downloaded!
          </>
        ) : (
          <>
            <ActionIcon className="h-3.5 w-3.5" />
            {actionLabel}
          </>
        )}
      </button>
    </div>
  );
}
