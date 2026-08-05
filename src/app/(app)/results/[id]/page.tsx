"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Download,
  FileCheck2,
  FileText,
  Receipt,
  RotateCcw,
  Sparkles,
  CheckCircle,
} from "lucide-react";
import ScoreGauge from "@/components/results/ScoreGauge";
import AttributeCard from "@/components/results/AttributeCard";
import ComplianceGap from "@/components/results/ComplianceGap";
import DocumentCard from "@/components/documents/DocumentCard";

const mockResult = {
  id: "demo-001",
  productName: "Ceylon Cinnamon - Alba Grade",
  category: "Spices & Essential Oils",
  market: "European Union (EU)",
  batchId: "CIN-2026-04",
  createdAt: "2026-08-01",
  complianceScore: 82,
  attributes: {
    material: "Pure Cinnamomum verum (Ceylon Cinnamon)",
    packaging: "Sealed food-grade glass jar",
    sizeCues: "250g net weight, Alba quills",
    qualityIssues: ["Missing batch expiry date formatting"],
  },
  missingItems: [
    {
      title: "Batch Expiry & Origin Labeling (SLSI 81)",
      description: "Package label must explicitly state 'Country of Origin: Sri Lanka' in English and German for EU entry.",
      severity: "error" as const,
    },
    {
      title: "Moisture Content Certificate (EDB)",
      description: "Moisture levels should be certified under 12.5% for international transit stability.",
      severity: "warning" as const,
    },
  ],
  documents: {
    specSheetUrl: "/api/generate-pdf?type=spec",
    checklistUrl: "/api/generate-pdf?type=checklist",
    invoiceUrl: "/api/generate-pdf?type=invoice",
  },
};

export default function ResultsPage() {
  const data = mockResult;
  const [downloadingZip, setDownloadingZip] = useState(false);
  const [zipSuccess, setZipSuccess] = useState(false);

  const handleExportZip = () => {
    setDownloadingZip(true);
    setTimeout(() => {
      setDownloadingZip(false);
      setZipSuccess(true);
      window.open(`/api/export-zip?product=${encodeURIComponent(data.productName)}`, "_blank");
      setTimeout(() => setZipSuccess(false), 3000);
    }, 800);
  };

  return (
    <div className="mx-auto max-w-7xl p-8">
      {/* Header section */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-3">
            <span className="rounded bg-slate-100 dark:bg-slate-800 px-2.5 py-1 text-xs font-bold text-slate-600 dark:text-slate-300">
              {data.category}
            </span>
            <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">
              Batch: {data.batchId}
            </span>
          </div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
            {data.productName}
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/upload"
            className="flex items-center gap-2 rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 text-xs font-bold text-slate-600 dark:text-slate-300 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Re-Analyze
          </Link>
          <button
            onClick={handleExportZip}
            disabled={downloadingZip}
            className="flex items-center gap-2 rounded bg-slate-900 dark:bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-slate-800 dark:hover:bg-emerald-500 disabled:opacity-50"
          >
            {zipSuccess ? (
              <>
                <CheckCircle className="h-3.5 w-3.5 text-emerald-300" />
                Package Exported!
              </>
            ) : downloadingZip ? (
              <>
                <Download className="h-3.5 w-3.5 animate-bounce" />
                Building ZIP Bundle...
              </>
            ) : (
              <>
                <Download className="h-3.5 w-3.5" />
                Export Complete Package (.zip)
              </>
            )}
          </button>
        </div>
      </div>

      {/* Top row: Score + Vision Attributes */}
      <div className="mb-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 shadow-sm">
          <ScoreGauge score={data.complianceScore} />
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 shadow-sm lg:col-span-2">
          <div className="mb-6 flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-emerald-500" />
                Gemini Vision Extracted Attributes
              </h3>
              <p className="text-xs text-slate-400 dark:text-slate-500">
                Automatically identified parameters from product photo and description
              </p>
            </div>
            <span className="rounded bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-800 px-2.5 py-1 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
              Vision Confidence 96%
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <AttributeCard label="Material / Content" value={data.attributes.material} />
            <AttributeCard label="Packaging Type" value={data.attributes.packaging} />
            <AttributeCard label="Net Weight & Size" value={data.attributes.sizeCues} />
            <AttributeCard
              label="Quality Check"
              value={data.attributes.qualityIssues.join(", ") || "No visible defects"}
            />
          </div>
        </div>
      </div>

      {/* Middle row: Gaps checklist */}
      <div className="mb-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 shadow-sm">
        <h3 className="mb-1 text-lg font-bold text-slate-900 dark:text-slate-100">
          SLSI & EDB Compliance Gaps
        </h3>
        <p className="mb-6 text-xs text-slate-500 dark:text-slate-400">
          Actionable checklist of items required to achieve 100% export readiness.
        </p>

        <div className="space-y-4">
          {data.missingItems.map((item, idx) => (
            <ComplianceGap
              key={idx}
              title={item.title}
              description={item.description}
              severity={item.severity}
            />
          ))}
        </div>
      </div>

      {/* Bottom row: Document Generation Cards */}
      <div>
        <h3 className="mb-1 text-lg font-bold text-slate-900 dark:text-slate-100">
          Generated Export Documentation
        </h3>
        <p className="mb-6 text-xs text-slate-500 dark:text-slate-400">
          Ready-to-use formal documentation derived from your product specifications.
        </p>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          <DocumentCard
            icon={FileText}
            title="Technical Spec Sheet"
            status="Ready"
            description="Formatted specification sheet with extracted attributes, tariff codes, and materials."
            actionLabel="Download PDF Spec"
            actionIcon={Download}
            href={data.documents.specSheetUrl}
          />
          <DocumentCard
            icon={FileCheck2}
            title="Export Readiness Checklist"
            status="Ready"
            description="SLSI 81 checklist with verification status for customs clearance."
            actionLabel="Download PDF Checklist"
            actionIcon={Download}
            href={data.documents.checklistUrl}
          />
          <DocumentCard
            icon={Receipt}
            title="Proforma Invoice"
            status="Draft"
            description="Standardized export invoice template with buyer terms and pricing breakdown."
            actionLabel="Download PDF Invoice"
            actionIcon={Download}
            href={data.documents.invoiceUrl}
          />
        </div>
      </div>
    </div>
  );
}
