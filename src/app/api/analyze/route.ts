import { NextResponse } from "next/server";
import { z } from "zod";
import { extractProductAttributes } from "@/lib/vision/extractor";
import { evaluateCompliance } from "@/lib/compliance/engine";
import { requireUser } from "@/lib/api/auth";

export const runtime = "nodejs";
export const maxDuration = 60;

const inputSchema = z.object({
  description: z.string().trim().max(5000).default(""),
  category: z.enum(["spices", "garments", "handicrafts", "food_processing"]),
  imagePath: z.string().max(500).nullable().optional(),
}).refine((value) => value.description || value.imagePath, "A photo or description is required.");

export async function POST(request: Request) {
  const auth = await requireUser();
  if (auth.response || !auth.user) return auth.response!;

  try {
    const parsed = inputSchema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid request." }, { status: 400 });
    const { description, category, imagePath } = parsed.data;
    let imageBase64: string | null = null;

    if (imagePath) {
      if (!imagePath.startsWith(`${auth.user.id}/`)) return NextResponse.json({ error: "Invalid image path." }, { status: 403 });
      const { data: image, error } = await auth.supabase.storage.from("product-images").download(imagePath);
      if (error || !image) return NextResponse.json({ error: "The uploaded image could not be read." }, { status: 400 });
      if (image.size > 10 * 1024 * 1024) return NextResponse.json({ error: "Image exceeds the 10MB limit." }, { status: 413 });
      imageBase64 = `data:${image.type};base64,${Buffer.from(await image.arrayBuffer()).toString("base64")}`;
    }

    const attributes = await extractProductAttributes(imageBase64, description, category);
    const compliance = evaluateCompliance(attributes);
    const { data: product, error: productError } = await auth.supabase.from("products").insert({
      owner_id: auth.user.id,
      name: attributes.productName || "Unnamed product",
      category,
      description,
      image_path: imagePath || null,
      extracted_attributes: attributes,
    }).select("id").single();
    if (productError) throw productError;

    const { data: analysis, error: analysisError } = await auth.supabase.from("analyses").insert({
      owner_id: auth.user.id,
      product_id: product.id,
      overall_score: compliance.overallScore,
      status: compliance.status,
      report: compliance,
      ruleset_version: compliance.rulesetVersion,
    }).select("id").single();
    if (analysisError) {
      await auth.supabase.from("products").delete().eq("id", product.id);
      if (imagePath) await auth.supabase.storage.from("product-images").remove([imagePath]);
      throw analysisError;
    }

    return NextResponse.json({ success: true, analysisId: analysis.id, extractionSource: attributes.extractionSource });
  } catch (error) {
    console.error("[analyze]", error);
    return NextResponse.json({ error: "Analysis failed. Please retry; no certification decision was made." }, { status: 500 });
  }
}
