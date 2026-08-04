# ExportReady — AI Export-Readiness Copilot for Sri Lankan SMEs

> **AI Challenge Sri Lanka 2026** | *SDG 9: Industry, Innovation & Infrastructure*

ExportReady is an AI-powered web platform designed to help Sri Lankan Small & Medium Enterprises (garments, spices, handicrafts, food processors) become export-ready.

---

## 🚀 4-Stage AI Pipeline Architecture

1. **Capture Stage**: SME uploads product photo(s) and a short text description.
2. **Vision & Extraction Stage**: Gemini Vision API extracts structured JSON product attributes (category, packaging, materials, net weight cues, quality markers).
3. **Compliance & Gap Analysis Stage**: Rules engine checks extracted attributes against Sri Lanka Standards Institution (SLSI) and Export Development Board (EDB) standards per product category.
4. **Document Generation Stage**: LLM transforms validated structured data into export-grade business documents (Product Spec Sheet, Export Readiness Checklist, Proforma Invoice).
5. **Insight Loop (Stretch Goal)**: Aggregates compliance gaps anonymously across uploads to highlight common hurdles for Sri Lankan SMEs.

---

## 👥 Team Workspaces & Responsibilities

- **Member 1 (Vision AI & Gap Prompts)**: `src/lib/vision/` & prompt chains.
- **Member 2 (Document Generation & PDF Engine)**: `src/lib/docgen/` & PDF template renderers.
- **Member 3 (Frontend & Dashboard UI)**: `src/app/`, `src/components/`.
- **Member 4 (SLSI/EDB Rules Base & Storage)**: `data/rules/`, `src/lib/compliance/`, auth/storage integration.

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
