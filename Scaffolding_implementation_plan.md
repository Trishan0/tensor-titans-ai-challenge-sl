# ExportReady — Project Implementation Plan & Status

Full-stack Next.js (TypeScript) web platform for **ExportReady** (AI Export-Readiness Copilot for Sri Lankan SMEs) aligned with SLSI and EDB export standards.

---

## 🏗️ Project Architecture & Status

```
Tensor-Titans---AI-Challenge-Sri-Lanka-2026/
├── data/
│   └── rules/               # Knowledge base JSONs for SLSI & EDB export standards
│       ├── garments.json
│       ├── spices.json
│       ├── handicrafts.json
│       └── food_processing.json
├── src/
│   ├── app/                 # Next.js App Router (Pages & API Routes)
│   │   ├── api/
│   │   │   ├── analyze/     # API route for vision extraction & gap analysis
│   │   │   ├── generate-pdf/# API route for document generation
│   │   │   └── insights/    # API route for aggregate analytics dashboard
│   │   ├── dashboard/       # SME upload history & analytics dashboard page
      ├── layout.tsx       # Root layout with modern navigation & theme
│   │   ├── page.tsx         # Main landing & upload page
│   │   └── globals.css      # Design system & Tailwind styles
│   ├── components/          # UI Components
│   │   ├── common/          # Header, Footer, Navbar, Loading Spinners
│   │   ├── upload/          # Drag-and-drop Image & Description Upload Form
│   │   ├── results/         # Compliance Score Card, Gap Analysis checklist
│   │   ├── documents/       # Spec Sheet preview, Invoice & Checklist PDF actions
│   │   └── insights/        # Aggregate compliance failure charts/stats
│   ├── lib/                 # Core Business Logic & Pipelines (Team Allocation)
│   │   ├── vision/          # [Member 1] Vision model attribute extraction, prompt & JSON schema
│   │   ├── compliance/      # [Member 4] SLSI/EDB Rules Engine & Gap Analysis logic
│   │   ├── docgen/          # [Member 2] LLM to PDF formatting & template engine
│   │   ├── insights/        # Anonymous gap logging & aggregate metrics store
│   │   └── db/              # Storage & auth helpers
│   └── types/               # Shared TypeScript Type Definitions
│       ├── product.ts
│       ├── compliance.ts
│       ├── document.ts
│       └── insights.ts
├── README.md                # Project documentation & team contribution guide
└── package.json             # Project dependencies & scripts
```

---

## 📋 Completed Modules & Features

### 1. Vision & Attribute Extraction Module (`src/lib/vision/`) — *Member 1*
- `src/lib/vision/schema.ts`:
  - Enforces `VISION_OUTPUT_SCHEMA` with Gemini JSON Schema mode.
  - Implements `VISION_EXTRACTION_SYSTEM_PROMPT` adhering to forced JSON output, exact 4 category enums (`spices`, `garments`, `handicrafts`, `food_processing`), multimodal dual-signal prompt fusion (Image + Text description), and strict non-guessing null-fallback rules.
- `src/lib/vision/extractor.ts`:
  - High-level extraction pipeline interface `extractProductAttributes(...)`.

### 2. Compliance & Gap Analysis Engine (`src/lib/compliance/`) — *Member 4*
- `src/lib/compliance/engine.ts`: Checks extracted JSON against rulebases in `data/rules/*.json` (SLSI & EDB rulesets). Calculates 0-100 export-readiness score and surfaces missing requirements.

### 3. Document Generation Pipeline (`src/lib/docgen/`) — *Member 2*
- `src/lib/docgen/generator.ts`: Formats compliance & attribute data into export spec sheets, checklists, and invoices.

### 4. Frontend & User Interface (`src/app/`) — *Member 3*
- Modern dark-mode UI layout with Tailwind CSS, hero header, product upload dropzone, category selector, compliance report card, gap checklist, and document hub.

---

## 🧪 Verification Plan

### Automated Verification
```bash
npm run build
npm run lint
```
