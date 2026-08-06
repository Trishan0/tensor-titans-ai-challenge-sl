import { ExtractedProductAttributes, ProductCategory } from '@/types';
import { VISION_OUTPUT_SCHEMA, VISION_EXTRACTION_SYSTEM_PROMPT, ALLOWED_CATEGORIES } from './schema';
import { isOllamaAvailable, generateWithOllama } from '@/lib/ollama/client';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { z } from 'zod';

export { VISION_OUTPUT_SCHEMA, VISION_EXTRACTION_SYSTEM_PROMPT, ALLOWED_CATEGORIES };

/**
 * Member 1 Responsibility:
 * Vision & Attribute Extraction Pipeline.
 * Priority Pipeline:
 * 1. Gemini Vision API (if GEMINI_API_KEY is present)
 * 2. Local Ollama Model (if Ollama is running or OLLAMA_MODEL is configured)
 * 3. Mock Extracted Attributes (Fallback for zero-setup local testing)
 */
export async function extractProductAttributes(
  imageBufferBase64: string | null,
  textDescription: string,
  declaredCategory?: ProductCategory
): Promise<ExtractedProductAttributes> {
  const apiKey = process.env.GEMINI_API_KEY;

  // 1. If Gemini API Key is configured, use Gemini multimodal extraction.
  if (apiKey) {
    try {
      const model = new GoogleGenerativeAI(apiKey).getGenerativeModel({
        model: process.env.GEMINI_MODEL || 'gemini-2.0-flash',
        generationConfig: { responseMimeType: 'application/json' },
      });
      const prompt = `${VISION_EXTRACTION_SYSTEM_PROMPT}\nDeclared Category: ${declaredCategory || 'spices'}\nProduct Description: ${textDescription || 'No text supplied.'}`;
      const parts: Parameters<typeof model.generateContent>[0] = [prompt];
      if (imageBufferBase64) {
        const match = imageBufferBase64.match(/^data:(image\/(?:jpeg|png|webp));base64,(.+)$/);
        if (match) parts.push({ inlineData: { mimeType: match[1], data: match[2] } });
      }
      const result = await model.generateContent(parts);
      return normalizeExtracted(JSON.parse(result.response.text()), declaredCategory, textDescription, 'gemini');
    } catch (error) {
      console.error('[VisionExtractor] Error extracting via Gemini API:', error);
    }
  }

  // 2. Check if local Ollama is available (e.g. llava, llama3.2-vision, llama3)
  const useOllama = process.env.USE_OLLAMA === 'true' || process.env.OLLAMA_MODEL;
  const ollamaOnline = useOllama || (await isOllamaAvailable());

  if (ollamaOnline) {
    console.log('[VisionExtractor] Using local Ollama model for vision & attribute extraction...');
    try {
      const prompt = `Declared Category: ${declaredCategory || 'spices'}\nProduct Description: ${textDescription}`;
      const jsonResponse = await generateWithOllama({
        prompt,
        systemPrompt: VISION_EXTRACTION_SYSTEM_PROMPT,
        imageBase64: imageBufferBase64 || undefined,
      });

      if (jsonResponse) {
        return normalizeExtracted(JSON.parse(jsonResponse), declaredCategory, textDescription, 'ollama');
      }
    } catch (err) {
      console.warn('[VisionExtractor] Ollama extraction failed, using structured fallback:', err);
    }
  }

  // 3. Conservative text-only fallback. Unknown fields remain unknown/false.
  return getTextFallbackAttributes(declaredCategory || 'spices', textDescription);
}

const extractedSchema = z.object({
  category: z.enum(ALLOWED_CATEGORIES).optional(),
  subCategory: z.string().nullable().optional(),
  productName: z.string().nullable().optional(),
  materialComposition: z.array(z.string()).optional(),
  packagingType: z.string().nullable().optional(),
  netWeightOrDimensions: z.string().nullable().optional(),
  countryOfOriginLabel: z.boolean().optional(),
  hsCodeDetected: z.string().nullable().optional(),
  hasIngredientsList: z.boolean().optional(),
  hasExpiryAndBatchInfo: z.boolean().optional(),
  hasNutritionalPanel: z.boolean().optional(),
  hasCareInstructions: z.boolean().optional(),
  visibleQualityMarkers: z.array(z.string()).optional(),
  warningsOrDefects: z.array(z.string()).optional(),
});

function normalizeExtracted(raw: unknown, declaredCategory: ProductCategory | undefined, description: string, extractionSource: 'gemini' | 'ollama'): ExtractedProductAttributes {
  const parsed = extractedSchema.parse(raw);
  return {
    category: parsed.category || declaredCategory || 'spices',
    subCategory: parsed.subCategory || undefined,
    productName: parsed.productName || description.trim().slice(0, 80) || 'Unnamed product',
    materialComposition: parsed.materialComposition || [],
    packagingType: parsed.packagingType || undefined,
    netWeightOrDimensions: parsed.netWeightOrDimensions || undefined,
    countryOfOriginLabel: parsed.countryOfOriginLabel === true,
    hsCodeDetected: parsed.hsCodeDetected || undefined,
    hasIngredientsList: parsed.hasIngredientsList === true,
    hasExpiryAndBatchInfo: parsed.hasExpiryAndBatchInfo === true,
    hasNutritionalPanel: parsed.hasNutritionalPanel === true,
    hasCareInstructions: parsed.hasCareInstructions === true,
    visibleQualityMarkers: parsed.visibleQualityMarkers || [],
    warningsOrDefects: parsed.warningsOrDefects || [],
    extractedAt: new Date().toISOString(), extractionSource, confidence: 0.8,
  };
}

function getTextFallbackAttributes(
  category: ProductCategory,
  description: string
): ExtractedProductAttributes {
  const lower = description.toLowerCase();
  const weight = description.match(/\b\d+(?:\.\d+)?\s?(?:mg|g|kg|ml|l|cm|mm|m)\b/i)?.[0];
  return {
    category,
    productName: description.trim().slice(0, 80) || 'Unnamed product',
    materialComposition: [], packagingType: undefined,
    netWeightOrDimensions: weight,
    countryOfOriginLabel: lower.includes('sri lanka') || lower.includes('pure ceylon'),
    hsCodeDetected: description.match(/\b\d{4}(?:\.\d{2})?\b/)?.[0],
    hasIngredientsList: lower.includes('ingredients:'),
    hasExpiryAndBatchInfo: /\b(exp|expiry|best before|batch|lot)\b/.test(lower),
    hasNutritionalPanel: lower.includes('nutrition'),
    hasCareInstructions: /\b(wash|care instruction|do not bleach)\b/.test(lower),
    visibleQualityMarkers: [],
    warningsOrDefects: ['Image attributes were not AI-extracted; review all fields manually.'],
    extractedAt: new Date().toISOString(),
    extractionSource: 'text_fallback', confidence: 0.35,
  };
}
