"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    const { error: updateError } = await createClient().auth.updateUser({ password });
    setLoading(false);
    if (updateError) setError(updateError.message);
    else router.push("/dashboard");
  }

  return <main className="flex min-h-screen items-center justify-center bg-slate-50 p-4 dark:bg-slate-950">
    <form onSubmit={submit} className="w-full max-w-md space-y-5 rounded-2xl border border-slate-200 bg-white p-8 shadow-xl dark:border-slate-800 dark:bg-slate-900">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Set a new password</h1>
      <input type="password" minLength={8} required autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="At least 8 characters" className="w-full rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800" />
      {error && <p role="alert" className="text-sm text-rose-600">{error}</p>}
      <button disabled={loading} className="w-full rounded-lg bg-slate-900 p-3 font-bold text-white disabled:opacity-50 dark:bg-emerald-600">{loading ? "Updating…" : "Update password"}</button>
    </form>
  </main>;
}
