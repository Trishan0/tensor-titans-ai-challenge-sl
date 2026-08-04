'use client';

import { useState } from 'react';
import { UploadForm } from '@/components/upload/UploadForm';
import { ScoreCard } from '@/components/results/ScoreCard';
import { GapAnalysis } from '@/components/results/GapAnalysis';
import { DocumentHub } from '@/components/documents/DocumentHub';
import { ComplianceReport, ExtractedProductAttributes, GeneratedDocumentsBundle, ProductCategory } from '@/types';
import { Sparkles, CheckCircle2, ShieldCheck, FileCheck } from 'lucide-react';

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<{
    attributes: ExtractedProductAttributes;
    compliance: ComplianceReport;
    documents: GeneratedDocumentsBundle;
  } | null>(null);

  const handleAnalyze = async (payload: { category: ProductCategory; description: string; imageBase64?: string }) => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success) {
        setAnalysisResult({
          attributes: data.attributes,
          compliance: data.compliance,
          documents: data.documents,
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-10">
      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          AI Challenge Sri Lanka 2026 — SDG 9 Solution
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-slate-100 tracking-tight leading-tight">
          Transform Your Product Into An <br />
          <span className="bg-gradient-to-r from-emerald-400 to-teal-200 bg-clip-text text-transparent">
            Export-Ready Global Standard
          </span>
        </h1>
        <p className="text-slate-400 text-sm md:text-base">
          Upload product photos & details. Our 4-stage AI vision pipeline extracts specs, evaluates SLSI/EDB compliance, and generates your complete export documentation bundle.
        </p>
      </div>

      {/* Upload Section */}
      <UploadForm onAnalyze={handleAnalyze} isLoading={isLoading} />

      {/* Results Section */}
      {analysisResult && (
        <div className="space-y-8 animate-fadeIn">
          <div className="border-t border-slate-800 pt-8">
            <h2 className="text-2xl font-bold text-slate-100 mb-6 flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-emerald-400" />
              AI Analysis & Compliance Report
            </h2>
            <div className="space-y-6">
              <ScoreCard report={analysisResult.compliance} />
              <GapAnalysis gaps={analysisResult.compliance.missingRequirements} />
              <DocumentHub documents={analysisResult.documents} />
            </div>
          </div>
        </div>
      )}

      {/* Pipeline Feature Badges */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-6 border-t border-slate-900 text-center">
        {[
          { title: '1. Photo Capture', desc: 'Multimodal image + text upload' },
          { title: '2. Vision Extraction', desc: 'Auto-extract attributes & materials' },
          { title: '3. Compliance Engine', desc: 'Rule check against SLSI & EDB rules' },
          { title: '4. Document Gen', desc: 'Auto-generate PDF spec & invoice' },
        ].map((stage, idx) => (
          <div key={idx} className="bg-slate-900/40 p-4 rounded-xl border border-slate-800/60">
            <span className="text-xs font-bold text-emerald-400">{stage.title}</span>
            <p className="text-xs text-slate-400 mt-1">{stage.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
