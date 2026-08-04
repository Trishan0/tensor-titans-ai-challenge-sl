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
  visibleQualityMarkers?: string[];
  warningsOrDefects?: string[];
  extractedAt: string;
}

export interface ProductUploadPayload {
  imageFile?: File;
  imageUrl?: string;
  description: string;
  declaredCategory?: ProductCategory;
}
