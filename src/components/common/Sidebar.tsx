"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  UploadCloud,
  CheckCircle2,
  History,
  Settings,
  HelpCircle,
  TrendingUp,
  X,
  Check,
} from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/upload", label: "Product Upload", icon: UploadCloud },
  { href: "/results/demo-001", label: "Results", icon: CheckCircle2 },
  { href: "/archives", label: "Archives", icon: History },
];

function SidebarLink({
  icon: Icon,
  label,
  active,
  href,
  onClick,
}: {
  icon: React.ElementType;
  label: string;
  active?: boolean;
  href: string;
  onClick?: () => void;
}) {
  if (onClick) {
    return (
      <button
        onClick={onClick}
        className="group flex w-full items-center gap-3 px-6 py-3.5 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-200 transition-all duration-200 text-left"
      >
        <Icon className="h-5 w-5 text-slate-400 dark:text-slate-500 group-hover:text-slate-900 dark:group-hover:text-slate-300" />
        <span className="text-sm">{label}</span>
      </button>
    );
  }

  return (
    <Link
      href={href}
      className={`group flex items-center gap-3 px-6 py-3.5 transition-all duration-200 ${
        active
          ? "border-r-4 border-slate-900 dark:border-slate-100 bg-slate-100 dark:bg-slate-800 font-bold text-slate-900 dark:text-slate-100"
          : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-200"
      }`}
    >
      <Icon
        className={`h-5 w-5 ${
          active ? "text-slate-900 dark:text-slate-100" : "text-slate-400 dark:text-slate-500 group-hover:text-slate-900 dark:group-hover:text-slate-300"
        }`}
      />
      <span className="text-sm">{label}</span>
    </Link>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const [activeModal, setActiveModal] = useState<"settings" | "support" | null>(null);

  return (
    <>
      <aside className="fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 transition-colors duration-200">
        <div className="mb-2 p-6">
          <Link href="/" className="mb-1 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded bg-slate-900 dark:bg-slate-100">
              <TrendingUp className="h-5 w-5 text-white dark:text-slate-900" />
            </div>
            <h1 className="text-xl font-black uppercase tracking-tight text-slate-900 dark:text-slate-100">
              ExportReady
            </h1>
          </Link>
          <p className="px-0.5 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
            Compliance Portal
          </p>
        </div>

        <div className="mb-6 px-6">
          <Link
            href="/upload"
            className="flex w-full items-center justify-center gap-2 rounded bg-slate-900 dark:bg-emerald-600 py-3 text-sm font-bold text-white shadow-lg shadow-slate-900/10 dark:shadow-emerald-900/20 transition-colors hover:bg-slate-800 dark:hover:bg-emerald-500 active:scale-[0.98]"
          >
            <UploadCloud className="h-4 w-4" />
            New Analysis
          </Link>
        </div>

        <nav className="flex-1">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && item.href !== "/dashboard" && pathname?.startsWith(item.href));

            return (
              <SidebarLink
                key={item.label}
                icon={item.icon}
                label={item.label}
                href={item.href}
                active={isActive}
              />
            );
          })}
        </nav>

        <div className="border-t border-slate-100 dark:border-slate-800 py-4">
          <SidebarLink
            icon={Settings}
            label="Settings"
            href="#"
            onClick={() => setActiveModal("settings")}
          />
          <SidebarLink
            icon={HelpCircle}
            label="Support"
            href="#"
            onClick={() => setActiveModal("support")}
          />
        </div>
      </aside>

      {/* Interactive Modal for Settings & Support */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4 mb-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 capitalize">
                {activeModal === "settings" ? "Portal Settings" : "ExportReady Support"}
              </h3>
              <button
                onClick={() => setActiveModal(null)}
                className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {activeModal === "settings" ? (
              <div className="space-y-4 text-xs text-slate-600 dark:text-slate-400">
                <div className="flex items-center justify-between rounded-lg border border-slate-200 dark:border-slate-800 p-3">
                  <div>
                    <p className="font-bold text-slate-900 dark:text-slate-100">SLSI Rule Engine Version</p>
                    <p className="text-[10px] text-slate-400">Sri Lanka Standards Institute 2026</p>
                  </div>
                  <span className="rounded bg-emerald-50 dark:bg-emerald-950 px-2 py-1 text-[10px] font-bold text-emerald-600">
                    v2.4 Active
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-slate-200 dark:border-slate-800 p-3">
                  <div>
                    <p className="font-bold text-slate-900 dark:text-slate-100">Auto PDF Generation</p>
                    <p className="text-[10px] text-slate-400">Auto-generate invoices on upload</p>
                  </div>
                  <span className="h-5 w-9 rounded-full bg-emerald-500 p-0.5 inline-flex items-center justify-end">
                    <span className="h-4 w-4 rounded-full bg-white shadow" />
                  </span>
                </div>
              </div>
            ) : (
              <div className="space-y-4 text-xs text-slate-600 dark:text-slate-400">
                <p>Need assistance with export documentation or SLSI compliance standards?</p>
                <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-4">
                  <p className="font-bold text-slate-900 dark:text-slate-100 mb-1">Sri Lanka Export Development Board (EDB) Helpline</p>
                  <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">+94 11 230 0700 | support@edb.gov.lk</p>
                </div>
              </div>
            )}

            <button
              onClick={() => setActiveModal(null)}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 dark:bg-emerald-600 py-2.5 text-xs font-bold text-white transition hover:bg-slate-800 dark:hover:bg-emerald-500"
            >
              <Check className="h-4 w-4" />
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
