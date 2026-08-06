import { NextResponse } from "next/server";
import { z } from "zod";
import { requireUser } from "@/lib/api/auth";
import type { ComplianceReport } from "@/types";

export async function GET(request: Request) {
  const auth = await requireUser();
  if (auth.response) return auth.response;
  const parsed = z.string().uuid().safeParse(new URL(request.url).searchParams.get("analysisId"));
  if (!parsed.success) return NextResponse.json({ error: "A valid analysis is required." }, { status: 400 });
  const { data: row } = await auth.supabase.from("analyses").select("id, overall_score, status, created_at, report, products(name, category)").eq("id", parsed.data).single();
  if (!row) return NextResponse.json({ error: "Analysis not found." }, { status: 404 });
  const product = Array.isArray(row.products) ? row.products[0] : row.products;
  const report = row.report as ComplianceReport;
  const summary = {
    analysisId: row.id,
    product,
    score: row.overall_score,
    status: row.status,
    rulesetVersion: report.rulesetVersion,
    missingRequirements: report.missingRequirements,
    sourceReferences: report.sourceReferences,
    disclaimer: report.disclaimer,
    generatedAt: new Date().toISOString(),
  };
  return new Response(JSON.stringify(summary, null, 2), {
    headers: { "Content-Type": "application/json", "Content-Disposition": `attachment; filename="ExportReady-${row.id.slice(0, 8)}.json"`, "Cache-Control": "private, no-store" },
  });
}
