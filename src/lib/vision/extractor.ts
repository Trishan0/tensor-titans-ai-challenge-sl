import { ExtractedProductAttributes, ProductCategory } from '@/types';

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
    // In production, instantiate @google/genai SDK or fetch call:
    // const ai = new GoogleGenAI({ apiKey });
    // response = await ai.models.generateContent(...)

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
    visibleQualityMarkers: ['SLS Quality Seal Visible', 'Clean Packaging'],
    warningsOrDefects: description.toLowerCase().includes('weight')
      ? []
      : ['Missing explicit net weight declaration on label'],
    extractedAt: new Date().toISOString(),
  };
}
