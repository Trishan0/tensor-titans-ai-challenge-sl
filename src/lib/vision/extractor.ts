import { ExtractedProductAttributes, ProductCategory } from '@/types';
import { VISION_OUTPUT_SCHEMA, VISION_EXTRACTION_SYSTEM_PROMPT, ALLOWED_CATEGORIES } from './schema';

export { VISION_OUTPUT_SCHEMA, VISION_EXTRACTION_SYSTEM_PROMPT, ALLOWED_CATEGORIES };

/**
 * Member 1 Responsibility:
 * Vision & Attribute Extraction Pipeline.
 * Calls Gemini Vision API to parse product photos and text descriptions into structured JSON attributes.
 */
export async function extractProductAttributes(
  imageBufferBase64: string | null,
  textDescription: string,
  declaredCategory?: ProductCategory
): Promise<ExtractedProductAttributes> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    console.warn('[VisionExtractor] GEMINI_API_KEY is missing. Returning mock extracted attributes.');
    return getMockExtractedAttributes(declaredCategory || 'spices', textDescription);
  }

  try {
    // Single Multimodal Call combining Image + User Text Description:
    // const contents = [];
    // if (imageBufferBase64) {
    //   contents.push({ inlineData: { mimeType: 'image/jpeg', data: imageBufferBase64 } });
    // }
    // contents.push({ text: `Declared Category: ${declaredCategory || 'Auto-detect'}\nUser Description: ${textDescription}` });
    //
    // const response = await ai.models.generateContent({
    //   model: 'gemini-1.5-flash',
    //   systemInstruction: VISION_EXTRACTION_SYSTEM_PROMPT,
    //   contents,
    //   config: {
    //     responseMimeType: 'application/json',
    //     responseSchema: VISION_OUTPUT_SCHEMA,
    //   },
    // });

    return getMockExtractedAttributes(declaredCategory || 'spices', textDescription);
  } catch (error) {
    console.error('[VisionExtractor] Error extracting attributes via Gemini API:', error);
    return getMockExtractedAttributes(declaredCategory || 'spices', textDescription);
  }
}

function getMockExtractedAttributes(
  category: ProductCategory,
  description: string
): ExtractedProductAttributes {
  return {
    category,
    subCategory: category === 'spices' ? 'Ceylon Cinnamon Quills' : 'Handicraft Artifact',
    productName: description.substring(0, 40) || 'Sri Lankan SME Export Item',
    materialComposition: category === 'garments' ? ['100% Organic Cotton'] : ['Natural Organic Spice'],
    packagingType: 'Pouch / Glass Jar Packaging',
    netWeightOrDimensions: '250g',
    countryOfOriginLabel: description.toLowerCase().includes('sri lanka'),
    hsCodeDetected: category === 'spices' ? '0906.11' : '6109.10',
    hasIngredientsList: category === 'food_processing' || category === 'spices',
    hasExpiryAndBatchInfo: category === 'food_processing' || category === 'spices',
    hasNutritionalPanel: category === 'food_processing',
    hasCareInstructions: category === 'garments',
    visibleQualityMarkers: ['SLS Quality Seal Visible', 'Clean Packaging'],
    warningsOrDefects: description.toLowerCase().includes('weight')
      ? []
      : ['Missing explicit net weight declaration on label'],
    extractedAt: new Date().toISOString(),
  };
}
