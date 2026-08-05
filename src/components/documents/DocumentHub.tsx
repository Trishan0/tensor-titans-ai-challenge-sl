'use client';

import { useState } from 'react';
import { ComplianceReport, ExtractedProductAttributes, GeneratedDocumentsBundle } from '@/types';
import { Download, FileCheck, FileSpreadsheet, Loader2, Receipt } from 'lucide-react';

interface DocumentHubProps {
  documents: GeneratedDocumentsBundle;
  attributes?: ExtractedProductAttributes;
  compliance?: ComplianceReport;
}

export function DocumentHub({ documents, attributes, compliance }: DocumentHubProps) {
  const [downloadingDoc, setDownloadingDoc] = useState<string | null>(null);

  const docs = [
    {
      title: 'Product Spec Sheet',
      icon: FileSpreadsheet,
      desc: 'Standardized B2B export specification sheet formatted for importers & customs.',
      type: 'specSheet',
    },
    {
      title: 'Export Readiness Checklist',
      icon: FileCheck,
      desc: 'Itemized verification checklist covering SLSI quality seals and EDB clearance.',
      type: 'checklist',
    },
    {
      title: 'Proforma Invoice Template',
      icon: Receipt,
      desc: 'Draft commercial invoice layout with fields requiring exporter review.',
      type: 'invoice',
    },
  ];

  const handleDownload = async (docType: string, title: string) => {
    setDownloadingDoc(docType);
    try {
      // Fallback attributes & compliance if not provided explicitly
      const reqAttributes = attributes || {
        category: 'spices',
        productName: documents.specSheet.title.replace('Export Specification Sheet — ', ''),
        countryOfOriginLabel: true,
        extractedAt: new Date().toISOString(),
      };

      const reqCompliance = compliance || {
        overallScore: 85,
        status: 'export_ready' as const,
        category: 'spices' as const,
        passedRulesCount: 5,
        totalRulesCount: 6,
        missingRequirements: [],
        recommendedHsCode: documents.specSheet.hsCode || '0906.11',
        assessedAt: new Date().toISOString(),
      };

      const response = await fetch('/api/generate-pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          docType,
          attributes: reqAttributes,
          compliance: reqCompliance,
          exporterName: documents.specSheet.exporterName,
        }),
      });

      if (!response.ok) {
        throw new Error(`Failed to generate PDF: ${response.statusText}`);
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ExportReady_${docType}_${new Date().toISOString().split('T')[0]}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error(`Error downloading ${title}:`, error);
      alert(`Failed to generate ${title}. Please try again.`);
    } finally {
      setDownloadingDoc(null);
    }
  };

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 backdrop-blur">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-lg font-bold text-slate-100">
            Auto-Generated Export Documents (PDF)
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Draft documents generated from preliminary checks; verify them with qualified authorities.
          </p>
        </div>
        <button
          type="button"
          onClick={() => handleDownload('all', 'Complete Export Bundle')}
          disabled={downloadingDoc !== null}
          className="py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-xs font-bold text-slate-950 flex items-center justify-center gap-2 transition shadow-lg shadow-emerald-500/10 shrink-0"
        >
          {downloadingDoc === 'all' ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Download className="w-4 h-4" />
          )}
          Download Full PDF Bundle
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {docs.map((doc) => {
          const Icon = doc.icon;
          const isDownloading = downloadingDoc === doc.type;
          return (
            <div
              key={doc.type}
              className="p-5 rounded-xl bg-slate-950 border border-slate-800 flex flex-col justify-between hover:border-slate-700 transition"
            >
              <div>
                <Icon className="w-8 h-8 text-emerald-400 mb-3" />
                <h4 className="font-semibold text-slate-200">{doc.title}</h4>
                <p className="text-xs text-slate-400 mt-1">{doc.desc}</p>
              </div>

              <button
                type="button"
                onClick={() => handleDownload(doc.type, doc.title)}
                disabled={downloadingDoc !== null}
                className="mt-5 w-full py-2 px-4 rounded-lg bg-slate-800 hover:bg-emerald-600 disabled:opacity-50 text-xs font-semibold text-white flex items-center justify-center gap-2 transition"
              >
                {isDownloading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Download className="w-4 h-4" />
                )}
                {isDownloading ? 'Generating PDF...' : 'Download PDF'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
