import { Sidebar } from "@/components/common/Sidebar";
import { Header } from "@/components/common/Header";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-200">
      <Sidebar />
      <div className="pl-64">
        <Header />
        <main className="p-4">{children}</main>
      </div>
    </div>
  );
}
