import { UploadForm } from "@/components/upload/UploadForm";
import StepIndicator from "@/components/upload/StepIndicator";

export default function UploadPage() {
  return (
    <div className="mx-auto max-w-5xl p-8">
      {/* Page heading */}
      <h2 className="mb-8 text-3xl font-bold text-slate-900 dark:text-slate-100">
        Product Upload
      </h2>

      {/* Stepper */}
      <div className="relative mb-10">
        {/* Full grey track */}
        <div className="absolute top-4 left-0 right-0 h-0.5 bg-slate-100 dark:bg-slate-800" />
        {/* Active segment: step 1 to step 2 = 0% → 50% */}
        <div className="absolute top-4 left-0 h-0.5 w-1/2 bg-slate-900 dark:bg-slate-100" />

        <div className="relative flex items-start justify-between">
          <StepIndicator step="1" label="Upload" active />
          <StepIndicator step="2" label="Extract" />
          <StepIndicator step="3" label="Review" />
        </div>
      </div>

      <UploadForm />
    </div>
  );
}
