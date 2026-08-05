import { Sidebar } from "@/components/common/Sidebar";
import { Header } from "@/components/common/Header";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: profile } = await supabase.from("profiles").select("full_name, company_name").eq("user_id", user.id).maybeSingle();
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-200">
      <Sidebar />
      <div className="pl-64">
        <Header name={profile?.full_name || user.email?.split("@")[0] || "Exporter"} email={user.email || ""} company={profile?.company_name || "SME Workspace"} />
        <main className="p-4">{children}</main>
      </div>
    </div>
  );
}
