import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { ComplianceReport, ExtractedProductAttributes } from "@/types";
import {
  Download,
  FileCheck2,
  FileText,
  Receipt,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import ScoreGauge from "@/components/results/ScoreGauge";
import AttributeCard from "@/components/results/AttributeCard";
import ComplianceGap from "@/components/results/ComplianceGap";
import DocumentCard from "@/components/documents/DocumentCard";

const categoryNames: Record<string, string> = { spices: "Spices & Essential Oils", garments: "Garments & Textiles", handicrafts: "Handicrafts & Arts", food_processing: "Processed Food" };

export default async function ResultsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: row } = await supabase.from("analyses").select("id, overall_score, created_at, report, products(*)").eq("id", id).single();
  if (!row) notFound();
  const product = Array.isArray(row.products) ? row.products[0] : row.products;
  if (!product) notFound();
  const report = row.report as ComplianceReport;
  const attributes = product.extracted_attributes as ExtractedProductAttributes;
  const data = {
    productName: product.name,
    category: categoryNames[product.category] || product.category,
    batchId: row.id.slice(0, 8).toUpperCase(),
    complianceScore: row.overall_score,
    attributes: {
      material: attributes.materialComposition?.join(", ") || "Not identified",
      packaging: attributes.packagingType || "Not identified",
      sizeCues: attributes.netWeightOrDimensions || "Not identified",
      qualityIssues: attributes.warningsOrDefects || [],
    },
    missingItems: report.missingRequirements.map((item) => ({ title: item.title, description: item.remediationStep || item.description, severity: item.severity === "critical" ? "error" as const : "warning" as const })),
    extractionSource: attributes.extractionSource || "unknown",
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
          <a
            href={`/api/export-zip?analysisId=${id}`}
            className="flex items-center gap-2 rounded bg-slate-900 dark:bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-slate-800 dark:hover:bg-emerald-500 disabled:opacity-50"
          >
            <Download className="h-3.5 w-3.5" />
            Export analysis summary
          </a>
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
                Extracted Product Attributes
              </h3>
              <p className="text-xs text-slate-400 dark:text-slate-500">
                Automatically identified parameters from product photo and description
              </p>
            </div>
            <span className="rounded bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-800 px-2.5 py-1 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
              {data.extractionSource === "gemini" ? "Gemini extraction" : data.extractionSource === "ollama" ? "Ollama extraction" : "Conservative text fallback"}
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
          Preliminary action list from draft rules; verify with SLSI, EDB and destination-market experts.
        </p>

        <div className="space-y-4">
          {data.missingItems.length ? data.missingItems.map((item, idx) => (
            <ComplianceGap
              key={idx}
              title={item.title}
              description={item.description}
              severity={item.severity}
            />
          )) : <p className="text-sm text-slate-500">No gaps were detected in the available evidence. This is not a certification decision.</p>}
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
            href={`/api/generate-pdf?analysisId=${id}&type=specSheet`}
          />
          <DocumentCard
            icon={FileCheck2}
            title="Export Readiness Checklist"
            status="Ready"
            description="Draft readiness checklist based on available evidence; expert verification is required."
            actionLabel="Download PDF Checklist"
            actionIcon={Download}
            href={`/api/generate-pdf?analysisId=${id}&type=checklist`}
          />
          <DocumentCard
            icon={Receipt}
            title="Proforma Invoice"
            status="Draft"
            description="Standardized export invoice template with buyer terms and pricing breakdown."
            actionLabel="Download PDF Invoice"
            actionIcon={Download}
            href={`/api/generate-pdf?analysisId=${id}&type=invoice`}
          />
        </div>
      </div>
    </div>
  );
}
