'use client';

import { useState } from 'react';
import { Upload, FileText, Sparkles, ArrowRight } from 'lucide-react';
import { ProductCategory } from '@/types';

interface UploadFormProps {
  onAnalyze: (data: { category: ProductCategory; description: string; imageBase64?: string }) => void;
  isLoading: boolean;
}

export function UploadForm({ onAnalyze, isLoading }: UploadFormProps) {
  const [category, setCategory] = useState<ProductCategory>('spices');
  const [description, setDescription] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAnalyze({
      category,
      description,
      imageBase64: imagePreview || undefined,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl backdrop-blur">
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-slate-200 mb-2">
            1. Select Product Export Category
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { id: 'spices', name: 'Spices & Oils' },
              { id: 'garments', name: 'Garments & Apparel' },
              { id: 'handicrafts', name: 'Handicrafts & Arts' },
              { id: 'food_processing', name: 'Processed Food' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setCategory(item.id as ProductCategory)}
                className={`py-3 px-4 rounded-xl text-sm font-medium border text-left transition ${
                  category === item.id
                    ? 'border-emerald-500 bg-emerald-950/40 text-emerald-300 ring-1 ring-emerald-500'
                    : 'border-slate-800 bg-slate-950/50 text-slate-400 hover:border-slate-700'
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-200 mb-2">
            2. Upload Product Photo(s)
          </label>
          <div className="border-2 border-dashed border-slate-700 hover:border-emerald-500 rounded-xl p-6 text-center cursor-pointer bg-slate-950/40 transition">
            <Upload className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
            <p className="text-sm font-medium text-slate-300">
              Drag & drop product photos or <span className="text-emerald-400 underline">browse</span>
            </p>
            <p className="text-xs text-slate-500 mt-1">PNG, JPG up to 10MB</p>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-200 mb-2">
            3. Product Description & Specifications
          </label>
          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe your product (e.g. Pure Ceylon Cinnamon quills 250g packaged in sealed pouch for European B2B buyers...)"
            className="w-full rounded-xl border border-slate-800 bg-slate-950 p-4 text-sm text-slate-200 placeholder-slate-500 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading || !description}
          className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 font-semibold text-white shadow-lg shadow-emerald-900/40 flex items-center justify-center gap-2 transition disabled:opacity-50"
        >
          {isLoading ? (
            <>
              <Sparkles className="w-5 h-5 animate-spin" />
              Running AI Compliance Extraction Pipeline...
            </>
          ) : (
            <>
              Analyze Export Readiness & Generate Specs
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
