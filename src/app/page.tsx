import Link from "next/link";
import { ArrowRight, FileCheck2, ScanSearch, ClipboardList, ShieldCheck } from "lucide-react";
import ScoreGauge from "@/components/results/ScoreGauge";
import { ThemeToggle } from "@/components/common/ThemeToggle";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {/* Top Bar */}
      <header className="mx-auto flex max-w-7xl items-center justify-between px-8 py-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 dark:bg-emerald-500 text-white dark:text-slate-950 shadow-md">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xl font-black uppercase tracking-tight">ExportReady</span>
            <span className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              Sri Lanka SME Copilot
            </span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <Link
            href="/login"
            className="text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
          >
            Sign In
          </Link>
          <Link
            href="/upload"
            className="rounded bg-slate-900 dark:bg-emerald-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-slate-800 dark:hover:bg-emerald-500"
          >
            Get Started
          </Link>
        </div>
      </header>

      {/* Main Hero */}
      <div className="mx-auto max-w-6xl px-8 py-16">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              SLSI / EDB compliance, automated
            </p>
            <h1 className="text-5xl font-bold leading-[1.1] text-slate-900 dark:text-slate-100">
              Turn a product photo into export-ready paperwork.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-500 dark:text-slate-400">
              Upload a photo and description of what you make. ExportReady checks
              it against Sri Lankan export standards, scores how ready it is, and
              generates the spec sheet, checklist, and proforma invoice you need to sell
              formally.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <Link
                href="/upload"
                className="inline-flex items-center gap-2 rounded bg-slate-900 dark:bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-slate-900/10 dark:shadow-emerald-950/20 transition-all hover:bg-slate-800 dark:hover:bg-emerald-500 active:scale-95"
              >
                Check a product
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 py-3.5 text-sm font-bold text-slate-700 dark:text-slate-300 transition-all hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                View Dashboard
              </Link>
            </div>
          </div>

          <div className="mx-auto w-full max-w-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
            <p className="mb-2 text-center text-[11px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              Ceylon Cinnamon - Alba Grade
            </p>
            <div className="scale-90">
              <ScoreGauge score={82} />
            </div>
          </div>
        </div>

        {/* Steps */}
        <div className="mt-24 grid gap-8 border-t border-slate-200 dark:border-slate-800 pt-12 sm:grid-cols-3">
          <Step
            icon={<ScanSearch className="h-5 w-5" />}
            title="Extract"
            text="A vision model reads your product photo and description for material, packaging, and size."
          />
          <Step
            icon={<ClipboardList className="h-5 w-5" />}
            title="Score"
            text="Attributes are checked against SLSI and EDB requirements for your product category."
          />
          <Step
            icon={<FileCheck2 className="h-5 w-5" />}
            title="Generate"
            text="Download a spec sheet, readiness checklist, and invoice template, ready to use."
          />
        </div>
      </div>
    </div>
  );
}

function Step({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="group">
      <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-500 dark:text-slate-400 transition group-hover:bg-slate-900 dark:group-hover:bg-slate-100 group-hover:text-white dark:group-hover:text-slate-900">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">{title}</h3>
      <p className="mt-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{text}</p>
    </div>
  );
}
