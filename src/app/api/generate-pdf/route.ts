import { NextResponse } from "next/server";
import { z } from "zod";
import { requireUser } from "@/lib/api/auth";
import { generateAndRenderPdf } from "@/lib/docgen/generator";
import type { ComplianceReport, DocType, ExtractedProductAttributes } from "@/types";

export const runtime = "nodejs";
export const maxDuration = 60;

const querySchema = z.object({
  analysisId: z.string().uuid(),
  type: z.enum(["specSheet", "checklist", "invoice", "all"]).default("specSheet"),
});

export async function GET(request: Request) {
  const auth = await requireUser();
  if (auth.response || !auth.user) return auth.response!;
  const url = new URL(request.url);
  const parsed = querySchema.safeParse({ analysisId: url.searchParams.get("analysisId"), type: url.searchParams.get("type") || "specSheet" });
  if (!parsed.success) return NextResponse.json({ error: "A valid analysis and document type are required." }, { status: 400 });

  try {
    const { data: row } = await auth.supabase.from("analyses").select("id, report, products(extracted_attributes)").eq("id", parsed.data.analysisId).single();
    if (!row) return NextResponse.json({ error: "Analysis not found." }, { status: 404 });
    const product = Array.isArray(row.products) ? row.products[0] : row.products;
    if (!product) return NextResponse.json({ error: "Product not found." }, { status: 404 });
    const { pdfBuffer, filename } = await generateAndRenderPdf(parsed.data.type as DocType, product.extracted_attributes as ExtractedProductAttributes, row.report as ComplianceReport);
    const storagePath = `${auth.user.id}/${row.id}/${parsed.data.type}.pdf`;
    const { error: uploadError } = await auth.supabase.storage.from("generated-documents").upload(storagePath, pdfBuffer, { contentType: "application/pdf", upsert: true });
    if (uploadError) throw uploadError;
    await auth.supabase.from("documents").upsert({ owner_id: auth.user.id, analysis_id: row.id, document_type: parsed.data.type, storage_path: storagePath }, { onConflict: "analysis_id,document_type" });
    const { data: signed, error: signedError } = await auth.supabase.storage.from("generated-documents").createSignedUrl(storagePath, 60, { download: filename });
    if (signedError || !signed) throw signedError;
    return NextResponse.redirect(signed.signedUrl);
  } catch (error) {
    console.error("[generate-pdf]", error);
    return NextResponse.json({ error: "Document generation failed." }, { status: 500 });
  }
}
