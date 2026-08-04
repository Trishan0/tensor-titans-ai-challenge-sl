import Link from 'next/link';
import { ShieldCheck, BarChart3, UploadCloud } from 'lucide-react';

export function Header() {
  return (
    <header className="border-b border-emerald-950/20 bg-slate-950/90 text-white backdrop-blur sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center text-white shadow-lg shadow-emerald-900/30">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-emerald-400 to-teal-200 bg-clip-text text-transparent">
              ExportReady
            </span>
            <span className="text-xs block text-slate-400 font-medium">Sri Lanka SME Copilot</span>
          </div>
        </Link>

        <nav className="flex items-center gap-6 text-sm font-medium">
          <Link
            href="/"
            className="flex items-center gap-2 text-slate-300 hover:text-emerald-400 transition"
          >
            <UploadCloud className="w-4 h-4" />
            Upload Product
          </Link>
          <Link
            href="/dashboard"
            className="flex items-center gap-2 text-slate-300 hover:text-emerald-400 transition"
          >
            <BarChart3 className="w-4 h-4" />
            Industry Insights
          </Link>
        </nav>
      </div>
    </header>
  );
}
