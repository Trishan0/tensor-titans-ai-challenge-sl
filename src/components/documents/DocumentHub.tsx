import { GeneratedDocumentsBundle } from '@/types';
import { Download, FileCheck, FileSpreadsheet, Receipt } from 'lucide-react';

export function DocumentHub({ documents }: { documents: GeneratedDocumentsBundle }) {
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
      desc: 'Compliant commercial invoice layout with HS codes and FOB terms.',
      type: 'invoice',
    },
  ];

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 backdrop-blur">
      <h3 className="text-lg font-bold text-slate-100 mb-4">
        Auto-Generated Export Documents (PDF)
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {docs.map((doc) => {
          const Icon = doc.icon;
          return (
            <div
              key={doc.type}
              className="p-5 rounded-xl bg-slate-950 border border-slate-800 flex flex-col justify-between"
            >
              <div>
                <Icon className="w-8 h-8 text-emerald-400 mb-3" />
                <h4 className="font-semibold text-slate-200">{doc.title}</h4>
                <p className="text-xs text-slate-400 mt-1">{doc.desc}</p>
              </div>

              <button
                type="button"
                onClick={() => alert(`Downloading ${doc.title}...`)}
                className="mt-5 w-full py-2 px-4 rounded-lg bg-slate-800 hover:bg-emerald-600 text-xs font-semibold text-white flex items-center justify-center gap-2 transition"
              >
                <Download className="w-4 h-4" />
                Download PDF
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
