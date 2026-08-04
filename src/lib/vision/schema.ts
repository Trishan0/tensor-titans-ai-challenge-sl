/**
 * Member 1: Vision / Attribute Extraction Prompt & JSON Output Schema
 * 
 * Key Principles Implemented:
 * 1. Forced JSON-Only Output: Configured for Gemini API Structured Outputs (responseMimeType: 'application/json' + responseSchema).
 * 2. Explicit Fixed Categories: Enforces exact matches to compliance rulebases ('spices', 'garments', 'handicrafts', 'food_processing').
 * 3. Strict Non-Guessing Policy: Explicitly instructs model to output null / "Unspecified" / false rather than hallucinating obscured or missing details.
 * 4. Multimodal Dual-Signal Fusion: Combines image + user text description in the same API call to resolve obscured or unreadable attributes.
 */

export const ALLOWED_CATEGORIES = ['spices', 'garments', 'handicrafts', 'food_processing'] as const;

export const VISION_OUTPUT_SCHEMA = {
  type: 'OBJECT',
  properties: {
    category: {
      type: 'STRING',
      enum: ALLOWED_CATEGORIES,
      description: 'EXACT primary category match. MUST be one of: spices, garments, handicrafts, food_processing. DO NOT invent arbitrary category names.',
    },
    subCategory: {
      type: 'STRING',
      nullable: true,
      description: 'Specific sub-category (e.g. Ceylon Cinnamon Quills, Batik Shirt, Wood Carving, Jam). Set to null if unable to determine from image or text.',
    },
    productName: {
      type: 'STRING',
      nullable: true,
      description: 'Extracted product name from label or text description. Set to null if not specified or unreadable.',
    },
    materialComposition: {
      type: 'ARRAY',
      items: { type: 'STRING' },
      description: 'Extracted raw materials or ingredients (e.g., ["100% Cotton"] or ["Ceylon Cinnamon"]). Empty array if not specified.',
    },
    packagingType: {
      type: 'STRING',
      nullable: true,
      description: 'Observed or described packaging container (e.g., "Pouch", "Glass Jar", "Vacuum Sealed Box"). Set to null if unidentifiable.',
    },
    netWeightOrDimensions: {
      type: 'STRING',
      nullable: true,
      description: 'Declared net weight or dimensions in metric units (e.g., "250g", "1kg", "30cm x 20cm"). Use user text description if photo label is obscured.',
    },
    countryOfOriginLabel: {
      type: 'BOOLEAN',
      description: 'MUST be true if "Made in Sri Lanka", "Product of Sri Lanka", or "Pure Ceylon" is visible in photo OR explicitly declared in user text. Otherwise false.',
    },
    hsCodeDetected: {
      type: 'STRING',
      nullable: true,
      description: 'Suggested 6-digit Harmonized System (HS) code (e.g., "0906.11", "6109.10"). Set to null if uncertain or low confidence.',
    },
    hasIngredientsList: {
      type: 'BOOLEAN',
      description: 'true ONLY if an itemized ingredient list or allergen notice is clearly visible on packaging or detailed in text. Otherwise false.',
    },
    hasExpiryAndBatchInfo: {
      type: 'BOOLEAN',
      description: 'true ONLY if manufacturing date, expiry date, or batch/lot number is clearly visible on packaging. Otherwise false.',
    },
    hasNutritionalPanel: {
      type: 'BOOLEAN',
      description: 'true ONLY if a nutrition facts panel/table is clearly visible on packaging. Otherwise false.',
    },
    hasCareInstructions: {
      type: 'BOOLEAN',
      description: 'true ONLY if garment care symbols or washing instructions tag are visible or stated. Otherwise false.',
    },
    visibleQualityMarkers: {
      type: 'ARRAY',
      items: { type: 'STRING' },
      description: 'List of observed positive quality features (e.g., ["SLS Quality Seal", "Barcode Present", "Hermetic Seal"]).',
    },
    warningsOrDefects: {
      type: 'ARRAY',
      items: { type: 'STRING' },
      description: 'List of visible non-compliance defects or missing mandatory packaging requirements (e.g., ["Missing net weight declaration", "No origin tag"]).',
    },
  },
  required: [
    'category',
    'countryOfOriginLabel',
    'hasIngredientsList',
    'hasExpiryAndBatchInfo',
    'hasNutritionalPanel',
    'hasCareInstructions',
    'visibleQualityMarkers',
    'warningsOrDefects',
  ],
};

export const VISION_EXTRACTION_SYSTEM_PROMPT = `
You are an expert AI Export-Readiness Inspector for Sri Lankan SMEs (Small and Medium Enterprises), conducting technical visual audit & compliance extraction for Sri Lanka Standards Institution (SLSI) and Export Development Board (EDB) export requirements.

### CRITICAL RULE 1: STRICT JSON-ONLY OUTPUT
- You MUST respond ONLY with a raw, valid JSON object strictly matching the provided JSON Schema.
- Do NOT output markdown code blocks (no \`\`\`json), no preambles, no conversational intros, and no explanations.

### CRITICAL RULE 2: FIXED CATEGORIES (STRICT ENUM)
You MUST classify the product into EXACTLY ONE of the following 4 categories. DO NOT invent arbitrary or custom category names:
1. "spices": Spices, Essential Oils, Tea & Herbs (e.g., Cinnamon quills/powder, Pepper, Cardamom, Cloves, Nutmeg).
2. "garments": Apparel, Textiles, Handloom & Batik Goods (e.g., Shirts, Dresses, Sarongs, Linen, Woven Items).
3. "handicrafts": Wood Carvings, Brassware, Masks, Eco-crafts & Traditional Art.
4. "food_processing": Processed Foods, Beverages, Coconut Oil/Milk, Jams, Chutneys, Sauces, Confectionery.

If a user declared a category, verify it against the visual evidence. If visually contradictory, use your visual classification from the 4 allowed categories.

### CRITICAL RULE 3: MULTIMODAL DUAL-SIGNAL FUSION (Image + User Text)
- You receive TWO complementary input signals in the SAME prompt call:
  1. Product Photo(s)
  2. User's Typed Description
- Use the user's typed description as a SECONDARY SIGNAL to disambiguate details or fill gaps that the image cannot clearly show (e.g., net weight stated in text like "250g pack", material composition like "100% organic cotton", or origin statement like "Produced in Matale, Sri Lanka").
- If an attribute (like net weight or material) is unreadable in the photo but clearly stated in the text description, extract it from the text description and populate the field.
- If text description claims "Made in Sri Lanka" or "Pure Ceylon", set countryOfOriginLabel to true even if the label text in the photo is too small or turned away from the camera.

### CRITICAL RULE 4: STRICT NON-GUESSING & NULL-FALLBACK POLICY
- DO NOT GUESS, ASSUME, OR HALLUCINATE values that are neither visually verified in the image NOR explicitly stated in the typed description.
- If a text item (such as net weight, ingredient list, expiry date, or HS code) is missing from BOTH image and typed description:
  - For string fields (subCategory, productName, netWeightOrDimensions, hsCodeDetected), return null or "Unspecified".
  - For boolean flags (countryOfOriginLabel, hasIngredientsList, hasExpiryAndBatchInfo, hasNutritionalPanel, hasCareInstructions), set to false unless confirmed.
- Under warningsOrDefects, log any missing mandatory export packaging/label requirements as explicit actionable warnings.
`;
