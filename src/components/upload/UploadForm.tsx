"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { useRouter } from "next/navigation";
import {
  UploadCloud,
  Loader2,
  ArrowRight,
  Lightbulb,
  Check,
  Sparkles,
} from "lucide-react";
import { ProductCategory } from "@/types";

const captureTips = [
  "Ensure good lighting; avoid glare on glossy labels.",
  "Capture nutritional facts panel flat and straight.",
  "Include barcode and lot number if visible.",
];

interface UploadFormProps {
  onAnalyze?: (data: { category: ProductCategory; description: string; imageBase64?: string }) => Promise<void>;
  isLoading?: boolean;
}

export function UploadForm({ onAnalyze, isLoading: externalLoading }: UploadFormProps) {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [category, setCategory] = useState<ProductCategory>("spices");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback((accepted: File[]) => {
    const picked = accepted[0];
    if (!picked) return;
    setFile(picked);
    setPreview(URL.createObjectURL(picked));

  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [".png", ".jpg", ".jpeg", ".webp"] },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024,
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!description && !file) {
      setError("Please add a product photo or description before submitting.");
      return;
    }
    setError(null);
    setSubmitting(true);

    try {
      if (onAnalyze) {
        let imageBase64: string | undefined;
        if (file) imageBase64 = await new Promise((resolve, reject) => {
          const reader = new FileReader(); reader.onload = () => resolve(String(reader.result)); reader.onerror = () => reject(reader.error); reader.readAsDataURL(file);
        });
        await onAnalyze({
          category,
          description,
          imageBase64: imageBase64 || undefined,
        });
      } else {
        let imagePath: string | null = null;
        if (file) {
          const { createClient } = await import("@/lib/supabase/client");
          const supabase = createClient();
          const { data: { user } } = await supabase.auth.getUser();
          if (!user) throw new Error("Your session expired. Please sign in again.");
          const extension = ({ "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" } as Record<string, string>)[file.type];
          if (!extension) throw new Error("Only JPG, PNG and WebP images are supported.");
          imagePath = `${user.id}/${crypto.randomUUID()}.${extension}`;
          const { error: uploadError } = await supabase.storage.from("product-images").upload(imagePath, file, { contentType: file.type, upsert: false });
          if (uploadError) throw uploadError;
        }
        const res = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            category,
            description,
            imagePath,
          }),
        });
        const data = await res.json();
        if (data.success) {
          router.push(`/results/${data.analysisId}`);
        } else {
          if (imagePath) {
            const { createClient } = await import("@/lib/supabase/client");
            await createClient().storage.from("product-images").remove([imagePath]);
          }
          throw new Error(data.error || "Analysis failed.");
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  const isLoading = externalLoading || submitting;

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Left Column: Upload + Category + Description */}
        <div className="space-y-6 lg:col-span-2">
          {/* Export Category Card */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
            <h3 className="mb-2 text-lg font-bold text-slate-900 dark:text-slate-100">
              Select Export Category
            </h3>
            <p className="mb-4 text-xs text-slate-500 dark:text-slate-400">
              Evaluates the current draft SLSI/EDB ruleset for your product sector.
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { id: "spices", name: "Spices & Oils" },
                { id: "garments", name: "Garments & Textiles" },
                { id: "handicrafts", name: "Handicrafts & Arts" },
                { id: "food_processing", name: "Processed Food" },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCategory(item.id as ProductCategory)}
                  className={`rounded-lg border p-3 text-left text-xs font-bold transition-all ${
                    category === item.id
                      ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 ring-1 ring-emerald-500"
                      : "border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700"
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>

          {/* Photo Upload Card */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 shadow-sm">
            <h3 className="mb-2 text-lg font-bold text-slate-900 dark:text-slate-100">
              Product Photography
            </h3>
            <p className="mb-6 text-sm text-slate-500 dark:text-slate-400">
              Upload clear images of the product, including packaging labels and ingredients for AI extraction.
            </p>

            <div
              {...getRootProps()}
              className={`group flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed p-10 transition-all ${
                isDragActive
                  ? "border-slate-400 dark:border-slate-500 bg-slate-100 dark:bg-slate-800"
                  : "border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/30 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800/60"
              }`}
            >
              <input {...getInputProps()} />
              {preview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={preview}
                  alt="Product preview"
                  className="h-40 w-40 rounded-lg object-cover shadow-sm"
                />
              ) : (
                <>
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white dark:bg-slate-800 shadow-sm transition-transform group-hover:scale-110">
                    <UploadCloud className="h-8 w-8 text-slate-400 transition-colors group-hover:text-slate-900 dark:group-hover:text-white" />
                  </div>
                  <p className="mb-1 text-sm font-bold text-slate-900 dark:text-slate-100">
                    Drag and drop files here
                  </p>
                  <p className="text-xs text-slate-400 dark:text-slate-500">
                    Support PNG, JPG, WEBP up to 10MB
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Description Card */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 shadow-sm">
            <h3 className="mb-2 text-lg font-bold text-slate-900 dark:text-slate-100">
              Product Description & Specs
            </h3>
            <p className="mb-4 text-xs text-slate-500 dark:text-slate-400">
              Describe ingredients, packaging materials, net weight, or batch number.
            </p>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="E.g., Ceylon Cinnamon Alba grade 250g packaged in sealed glass jars for European export..."
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-4 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:border-slate-400 focus:outline-none dark:focus:border-slate-500"
            />
          </div>

          {error && (
            <div className="rounded-lg border border-rose-200 bg-rose-50 dark:border-rose-900 dark:bg-rose-950 p-4 text-xs font-bold text-rose-600 dark:text-rose-400">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 dark:bg-emerald-600 py-4 text-sm font-bold text-white shadow-lg shadow-slate-900/10 dark:shadow-emerald-950/20 transition-all hover:bg-slate-800 dark:hover:bg-emerald-500 active:scale-[0.99] disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Analyzing SLSI / EDB Compliance...
              </>
            ) : (
              <>
                Analyze Compliance & Generate Spec Sheet
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </div>

        {/* Right Column: Tips & Guidelines */}
        <div className="space-y-6">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-2 text-slate-900 dark:text-slate-100">
              <Lightbulb className="h-5 w-5 text-amber-500" />
              <h4 className="font-bold">Photography Tips</h4>
            </div>
            <ul className="space-y-3">
              {captureTips.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-500" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
            <div className="mb-3 flex items-center gap-2 text-slate-900 dark:text-slate-100">
              <Sparkles className="h-5 w-5 text-emerald-500" />
              <h4 className="font-bold">What happens next?</h4>
            </div>
            <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              The configured extractor identifies product parameters, runs preliminary rules, and prepares draft PDF spec sheets and checklists for review.
            </p>
          </div>
        </div>
      </div>
    </form>
  );
}
