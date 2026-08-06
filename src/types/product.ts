export type ProductCategory = 'spices' | 'garments' | 'handicrafts' | 'food_processing';

export interface ExtractedProductAttributes {
  category: ProductCategory;
  subCategory?: string;
  productName?: string;
  materialComposition?: string[];
  packagingType?: string;
  netWeightOrDimensions?: string;
  countryOfOriginLabel: boolean;
  hsCodeDetected?: string;
  hasIngredientsList?: boolean;
  hasExpiryAndBatchInfo?: boolean;
  hasNutritionalPanel?: boolean;
  hasCareInstructions?: boolean;
  visibleQualityMarkers?: string[];
  warningsOrDefects?: string[];
  extractedAt: string;
  extractionSource?: 'gemini' | 'ollama' | 'text_fallback';
  confidence?: number;
}

export interface ProductUploadPayload {
  imageFile?: File;
  imageUrl?: string;
  description: string;
  declaredCategory?: ProductCategory;
}
