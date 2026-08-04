/**
 * Member 1 Output Schema & Prompts for Gemini Vision Attribute Extraction.
 */

export const VISION_OUTPUT_SCHEMA = {
  type: 'OBJECT',
  properties: {
    category: {
      type: 'STRING',
      enum: ['spices', 'garments', 'handicrafts', 'food_processing'],
      description: 'Primary product category classification.',
    },
    subCategory: {
      type: 'STRING',
      description: 'Specific sub-category (e.g. Ceylon Cinnamon Quills, Batik Shirt, Wood Carving, Jam).',
    },
    productName: {
      type: 'STRING',
      description: 'Name of the product extracted from text or packaging label.',
    },
    materialComposition: {
      type: 'ARRAY',
      items: { type: 'STRING' },
      description: 'Extracted raw materials or ingredients composition (e.g., 100% Organic Cotton, Pure Cinnamon).',
    },
    packagingType: {
      type: 'STRING',
      description: 'Observed packaging type (e.g., Pouch, Glass Jar, Cardboard Box, Vacuum Packaged).',
    },
    netWeightOrDimensions: {
      type: 'STRING',
      description: 'Declared net weight or physical dimensions (e.g., 250g, 1kg, 30cm x 20cm). Return "Unspecified" if missing.',
    },
    countryOfOriginLabel: {
      type: 'BOOLEAN',
      description: 'True if "Made in Sri Lanka", "Product of Sri Lanka", or "Pure Ceylon" is visible or declared.',
    },
    hsCodeDetected: {
      type: 'STRING',
      description: 'Suggested 6-digit Harmonized System (HS) export tariff code (e.g. 0906.11, 6109.10).',
    },
    hasIngredientsList: {
      type: 'BOOLEAN',
      description: 'True if an itemized ingredient list or allergen notice is present.',
    },
    hasExpiryAndBatchInfo: {
      type: 'BOOLEAN',
      description: 'True if manufacturing date, expiry date, or batch number is visible.',
    },
    hasNutritionalPanel: {
      type: 'BOOLEAN',
      description: 'True if a nutrition facts panel is visible on packaging.',
    },
    hasCareInstructions: {
      type: 'BOOLEAN',
      description: 'True if garment care symbols or washing instructions are visible.',
    },
    visibleQualityMarkers: {
      type: 'ARRAY',
      items: { type: 'STRING' },
      description: 'List of observed positive quality indicators (e.g., SLS Quality Seal, Barcode, Clean Vacuum Seal).',
    },
    warningsOrDefects: {
      type: 'ARRAY',
      items: { type: 'STRING' },
      description: 'List of visible defects, missing mandatory export label elements, or packaging flaws.',
    },
  },
  required: ['category', 'countryOfOriginLabel'],
};

export const VISION_SYSTEM_PROMPT = `
You are an expert AI Export-Readiness Inspector for Sri Lankan Small and Medium Enterprises (SMEs), specialized in evaluating product images and descriptions for export compliance under Sri Lanka Standards Institution (SLSI) and Export Development Board (EDB) standards.

Analyze the uploaded product image(s) and description carefully. Extract all relevant product attributes and evaluate the packaging and labeling against export requirements.

Focus on:
1. Product Category ('spices', 'garments', 'handicrafts', or 'food_processing').
2. Packaging quality, net weight, and metric units declaration.
3. Origin declaration ("Made in Sri Lanka", "Product of Sri Lanka", "Pure Ceylon").
4. 6-digit Harmonized System (HS) code suggestion.
5. Presence of ingredient lists, expiry/batch details, nutrition panels, or garment care tags depending on category.
6. Positive quality markers and visible deficiencies or non-compliance warnings.
`;
