# ExportReady — AI Export-Readiness Copilot for Sri Lankan SMEs

> Results are preliminary guidance, not certification, customs clearance, legal advice, or SLSI/EDB endorsement. The current rules require domain review before public production use.

The production architecture uses Supabase Auth/Postgres/private Storage and one Next.js deployment on Vercel. Follow [the deployment runbook](docs/DEPLOYMENT.md) and [rule governance process](docs/RULE_GOVERNANCE.md).

ExportReady is an AI-powered web platform designed to help Sri Lankan Small & Medium Enterprises (garments, spices, handicrafts, food processors) achieve export compliance under Sri Lanka Standards Institution (SLSI) and Export Development Board (EDB) guidelines.

---

## 🚀 4-Stage AI Pipeline Architecture

1. **Capture Stage**: SME uploads product photo(s) and a short text description.
2. **Vision & Extraction Stage**: Multimodal Gemini Vision model combines image + user text to extract structured product attributes into a strict JSON Schema.
3. **Compliance & Gap Analysis Stage**: Rules engine checks extracted attributes against SLSI and EDB rulesets per product category (`spices`, `garments`, `handicrafts`, `food_processing`).
4. **Document Generation Stage**: LLM transforms validated structured data into export-grade business documents (Product Spec Sheet, Export Readiness Checklist, Proforma Invoice).
5. **Insight Loop (Stretch Goal)**: Aggregates compliance gaps anonymously across uploads to highlight common hurdles for Sri Lankan SMEs.

---

## 👁️ Vision & Attribute Extraction Module (`src/lib/vision/`)

### Key Design Principles:
1. **Forced JSON-Only Output**: Configured for Gemini API Structured Outputs (`responseMimeType: 'application/json'` and `responseSchema`).
2. **Strict Fixed Categories (Enum)**: Must match exactly one of: `spices`, `garments`, `handicrafts`, or `food_processing`.
3. **Multimodal Dual-Signal Fusion**: Fuses photo visual features with user-typed text descriptions in a single API call to fill unreadable attributes (e.g. net weight, material composition).
4. **Strict Non-Guessing Policy**: Instructs the model to output `null` or `false` rather than hallucinating obscured or unreadable label items.

### Extracted Attributes Schema (`ExtractedProductAttributes`):
- `category`: `'spices' | 'garments' | 'handicrafts' | 'food_processing'`
- `subCategory`: Specific sub-category (e.g., *Ceylon Cinnamon Quills*, *Batik Shirt*)
- `productName`: Name of product from label/text
- `materialComposition`: String array of ingredients/materials
- `packagingType`: Container type (e.g., *Pouch*, *Glass Jar*)
- `netWeightOrDimensions`: Metric declaration (e.g., *250g*, *1kg*)
- `countryOfOriginLabel`: Boolean flag (*Made in Sri Lanka* / *Pure Ceylon*)
- `hsCodeDetected`: Suggested 6-digit export tariff code (e.g., *0906.11*, *6109.10*)
- `hasIngredientsList`: Boolean flag for food/spices label requirements
- `hasExpiryAndBatchInfo`: Boolean flag for expiry/manufacturing date & batch tag
- `hasNutritionalPanel`: Boolean flag for nutrition facts panel
- `hasCareInstructions`: Boolean flag for garment care & washing symbols
- `visibleQualityMarkers`: Array of positive quality indicators (e.g., *SLS Quality Seal*)
- `warningsOrDefects`: Array of non-compliance warnings or missing packaging elements

---

## ⚖️ Compliance Gap-Analysis Prompt Engineering Module (`src/lib/compliance/`)

### Key Design Principles:
1. **Strict Grounded Reasoning (Zero Regulation Hallucinations)**: The LLM is **never** asked to recall regulations or compliance items from memory.
2. **Rules Provided as Data**: Sector rules (`spices.json`, `garments.json`, etc.) are passed directly in the prompt payload (`rules_json`), forcing the model to perform comparison and explanation over supplied data.
3. **Structured JSON Gap Output**: Produces `readiness_score` (0-100), `missing_required`, `missing_recommended`, and specific `notes` explaining why each missing item matters for export clearance.

### Prompt Template:
```text
System: You are a compliance checker. You will be given (1) extracted product 
attributes, (2) a list of required and recommended export documentation items 
for that product category. Compare them and identify which required/recommended 
items are missing or unclear based on the attributes. Do not invent additional 
requirements beyond the list provided. Output JSON: 
{ readiness_score: 0-100, missing_required: [...], missing_recommended: [...], 
  notes: "one sentence per missing item explaining why it matters" }

User: Attributes: {extracted_json}
Requirements for category "{category}": {rules_json}
```

---

## 👥 Team Workspaces & Responsibilities

| Member | Responsibility | Key Code Directories |
| :--- | :--- | :--- |
| **Member 1** | **Vision AI & Extraction Prompts** | [src/lib/vision/](file:///e:/Documents/Projects/AI%20Challenge%20Sri%20Lanka%202026/project/src/lib/vision/) (`extractor.ts`, `schema.ts`) |
| **Member 2** | **Document Generation & PDF Engine** | [src/lib/docgen/](file:///e:/Documents/Projects/AI%20Challenge%20Sri%20Lanka%202026/project/src/lib/docgen/) (`generator.ts`) |
| **Member 3** | **Frontend & Dashboard UI** | [src/app/](file:///e:/Documents/Projects/AI%20Challenge%20Sri%20Lanka%202026/project/src/app/), [src/components/](file:///e:/Documents/Projects/AI%20Challenge%20Sri%20Lanka%202026/project/src/components/) |
| **Member 4** | **SLSI/EDB Rules Engine & Storage** | [data/rules/](file:///e:/Documents/Projects/AI%20Challenge%20Sri%20Lanka%202026/project/data/rules/), [src/lib/compliance/](file:///e:/Documents/Projects/AI%20Challenge%20Sri%20Lanka%202026/project/src/lib/compliance/) (`engine.ts`) |

---

## 🛠️ Quickstart Guide

### Prerequisites
- Node.js 18.x or later
- npm or yarn

### Setup
```bash
# Clone the repository
git clone https://github.com/inusha-thathsara/Tensor-Titans---AI-Challenge-Sri-Lanka-2026.git
cd Tensor-Titans---AI-Challenge-Sri-Lanka-2026

# Install dependencies
npm install

# Copy environment template
cp .env.example .env.local

# Run local development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🧪 Verification & Build Commands

```bash
# Type check & build production bundle
npm run build

# Run linter
npm run lint
```
