"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, Bell, HelpCircle, User, LogOut, CheckCircle2, ShieldAlert } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showHelp, setShowHelp] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/results/demo-001`);
    }
  };

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-8 transition-colors duration-200">
      <form onSubmit={handleSearchSubmit} className="flex max-w-xl flex-1 items-center gap-4">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products, batches, or SLSI documents (press Enter)..."
            className="w-full rounded-full border border-slate-200 bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200 py-2 pl-10 pr-4 text-sm transition-all focus:border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-900/5 dark:focus:border-slate-500"
          />
        </div>
      </form>

      <div className="flex items-center gap-5 relative">
        <ThemeToggle />
        <div className="h-6 w-px bg-slate-200 dark:bg-slate-700"></div>

        {/* Notifications Icon & Popover */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfileMenu(false);
              setShowHelp(false);
            }}
            className="group relative flex items-center justify-center p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5 text-slate-400 transition-colors group-hover:text-slate-900 dark:group-hover:text-slate-200" />
            <span className="absolute right-0 top-0 h-2.5 w-2.5 rounded-full border-2 border-white dark:border-slate-900 bg-rose-500" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-2xl z-50">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 mb-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100">
                  Compliance Alerts
                </h4>
                <span className="rounded bg-rose-50 dark:bg-rose-950 px-2 py-0.5 text-[10px] font-bold text-rose-600 dark:text-rose-400">
                  2 New
                </span>
              </div>
              <div className="space-y-3 text-xs">
                <div className="flex items-start gap-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 p-2.5">
                  <ShieldAlert className="h-4 w-4 text-amber-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-bold text-slate-900 dark:text-slate-100">SLSI 81 Rule Update</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">New origin packaging guidelines for European B2B exports.</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 p-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-bold text-slate-900 dark:text-slate-100">Batch CIN-2026-04 Verified</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">Spec sheet PDF downloaded successfully.</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Help Icon & Popover */}
        <div className="relative">
          <button
            onClick={() => {
              setShowHelp(!showHelp);
              setShowNotifications(false);
              setShowProfileMenu(false);
            }}
            className="flex items-center justify-center p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
            aria-label="Help"
          >
            <HelpCircle className="h-5 w-5" />
          </button>

          {showHelp && (
            <div className="absolute right-0 mt-3 w-72 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-2xl z-50 text-xs">
              <h4 className="font-bold text-slate-900 dark:text-slate-100 mb-2">Need Export Guidance?</h4>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-3">
                ExportReady cross-references your uploaded photos against SLSI standards for Spices, Apparel, Processed Food & Handicrafts.
              </p>
              <Link
                href="/upload"
                onClick={() => setShowHelp(false)}
                className="inline-block font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                Upload a product to analyze →
              </Link>
            </div>
          )}
        </div>

        {/* User Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setShowProfileMenu(!showProfileMenu);
              setShowNotifications(false);
              setShowHelp(false);
            }}
            className="group flex cursor-pointer items-center gap-3 border-l border-slate-100 dark:border-slate-700 pl-6 text-left"
          >
            <div className="text-right">
              <p className="text-xs font-bold text-slate-900 dark:text-slate-100">Manager Profile</p>
              <p className="text-[10px] text-slate-400 dark:text-slate-500">Sri Lanka Operations</p>
            </div>
            <div className="h-9 w-9 overflow-hidden rounded-full border border-slate-300 dark:border-slate-600 bg-slate-200 dark:bg-slate-700 transition-colors group-hover:border-slate-400 dark:group-hover:border-slate-500 flex items-center justify-center">
              <User className="h-5 w-5 text-slate-500 dark:text-slate-400" />
            </div>
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-3 w-56 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2 shadow-2xl z-50">
              <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800 mb-1">
                <p className="text-xs font-bold text-slate-900 dark:text-slate-100">Signed in as Manager</p>
                <p className="text-[10px] text-slate-400">export@srilanka-sme.lk</p>
              </div>
              <Link
                href="/dashboard"
                onClick={() => setShowProfileMenu(false)}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <User className="h-4 w-4" />
                Profile Dashboard
              </Link>
              <Link
                href="/login"
                onClick={() => setShowProfileMenu(false)}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
