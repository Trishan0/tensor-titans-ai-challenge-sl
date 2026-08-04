# ExportReady — Project Scaffold Implementation Plan

Scaffold a clean, modern, and production-ready full-stack Next.js (TypeScript) project repository for **ExportReady** (AI Export-Readiness Copilot for Sri Lankan SMEs) aligned with the AI Challenge Sri Lanka 2026 proposal and guidelines.

## User Review Required

> [!IMPORTANT]
> **Tech Stack Selection**: 
> - **Framework**: Next.js 14+ (App Router) with TypeScript & Tailwind CSS. Next.js provides seamless full-stack capabilities (React UI + Node/Edge API routes for AI processing & PDF generation) ideal for Vercel/Render deployment.
> - **AI & Pipeline Integration**: Modular services for Vision Extraction, Compliance Gap Analysis Engine, and LLM PDF Document Generation.
> - **Repository Setup**: Initialized with Git, connected to remote `https://github.com/inusha-thathsara/Tensor-Titans---AI-Challenge-Sri-Lanka-2026.git`.

> [!NOTE]
> The directory structure is tailored to the 4-person team task allocation described in the proposal, giving each team member clear, isolated component boundaries.

---

## Proposed Project Structure & Architecture

```
Tensor-Titans---AI-Challenge-Sri-Lanka-2026/
├── .github/
│   └── workflows/           # CI/CD workflows for linting and build checks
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
│   │   ├── results/         # Results view page (Compliance score + documents)
│   │   ├── layout.tsx       # Root layout with modern navigation & theme
│   │   ├── page.tsx         # Main landing & upload page
│   │   └── globals.css      # Design system & Tailwind styles
│   ├── components/          # UI Components
│   │   ├── common/          # Header, Footer, Navbar, Loading Spinners
│   │   ├── upload/          # Drag-and-drop Image & Description Upload Form
│   │   ├── results/         # Compliance Score Card, Gap Analysis checklist
│   │   ├── documents/       # Spec Sheet preview, Invoice & Checklist PDF actions
│   │   └── insights/        # Aggregate compliance failure charts/stats
│   ├── lib/                 # Core Business Logic & Pipelines (Team Allocation)
│   │   ├── vision/          # [Member 1] Vision model attribute extraction service & prompts
│   │   ├── compliance/      # [Member 4] SLSI/EDB Rules Engine & Gap Analysis logic
│   │   ├── docgen/          # [Member 2] LLM to PDF formatting & template engine
│   │   ├── insights/        # Anonymous gap logging & aggregate metrics store
│   │   └── db/              # Storage & auth helpers (Supabase/Prisma/LocalStorage)
│   └── types/               # Shared TypeScript Type Definitions
│       ├── product.ts
│       ├── compliance.ts
│       ├── document.ts
│       └── insights.ts
├── .env.example             # Template for API keys (Gemini API, Storage credentials)
├── .gitignore               # Node & Next.js ignore rules
├── package.json             # Project dependencies & scripts
├── tsconfig.json            # TypeScript configuration
├── tailwind.config.ts       # Tailwind CSS design system configuration
└── README.md                # Project documentation & team contribution guide
```

---

## Proposed Changes

### Core Configuration & Repository Setup

#### [NEW] [package.json](file:///e:/Documents/Projects/AI%20Challenge%20Sri%20Lanka%202026/project/package.json)
Initialize npm package with Next.js, React, Lucide React icons, Tailwind CSS, `@google/genai` (or standard Gemini SDK), `@react-pdf/renderer` or PDF tools, and TypeScript dev dependencies.

#### [NEW] [tsconfig.json](file:///e:/Documents/Projects/AI%20Challenge%20Sri%20Lanka%202026/project/tsconfig.json)
TypeScript compiler options configured with path aliases (`@/*` -> `./src/*`).

#### [NEW] [tailwind.config.ts](file:///e:/Documents/Projects/AI%20Challenge%20Sri%20Lanka%202026/project/tailwind.config.ts) & [src/app/globals.css](file:///e:/Documents/Projects/AI%20Challenge%20Sri%20Lanka%202026/project/src/app/globals.css)
Design system configuration tailored for a modern, sleek interface with Sri Lankan SME branding (emerald, saffron, navy accents, dynamic dark mode accents).

#### [NEW] [.env.example](file:///e:/Documents/Projects/AI%20Challenge%20Sri%20Lanka%202026/project/.env.example)
Template environment variables for AI model API keys (`GEMINI_API_KEY`), database connection, and file upload parameters.

#### [NEW] [README.md](file:///e:/Documents/Projects/AI%20Challenge%20Sri%20Lanka%202026/project/README.md)
Comprehensive documentation detailing the project vision, 4-stage pipeline, team responsibilities, local setup guide, and deployment instructions.

---

### Pipeline & Service Modules (Team-Member Modules)

#### [NEW] [src/types/index.ts](file:///e:/Documents/Projects/AI%20Challenge%20Sri%20Lanka%202026/project/src/types/index.ts)
Shared interfaces for:
- `ProductUploadPayload`: Image file/URL + text description.
- `ExtractedProductAttributes`: Category, material, packaging, net weight, size cues, visible defects.
- `ComplianceReport`: Overall score (0-100), missing SLSI/EDB requirements, category-specific checklist.
- `ExportDocumentPayload`: Data structures for Spec Sheet, Export Readiness Checklist, and Invoice.

#### [NEW] [src/lib/vision/extractor.ts](file:///e:/Documents/Projects/AI%20Challenge%20Sri%20Lanka%202026/project/src/lib/vision/extractor.ts)
*(Member 1 Responsibility)*
Interface & implementation scaffold for multimodal vision extraction using Gemini Vision to extract structured JSON product attributes.

#### [NEW] [src/lib/compliance/engine.ts](file:///e:/Documents/Projects/AI%20Challenge%20Sri%20Lanka%202026/project/src/lib/compliance/engine.ts)
*(Member 4 Responsibility)*
Rules engine that evaluates extracted product attributes against SLSI standards and EDB documentation requirements.

#### [NEW] [data/rules/](file:///e:/Documents/Projects/AI%20Challenge%20Sri%20Lanka%202026/project/data/rules/)
Initial rule databases for Sri Lankan export sectors:
- `spices.json`: Ceylon Cinnamon, Pepper, Tea standards (HS codes, moisture limits, net weight, origin seal).
- `garments.json`: Apparel labeling (fiber content, care instructions, origin tag).
- `handicrafts.json`: Wooden/brass crafts (material certification, dimensions).
- `food_processing.json`: Packaging, expiry, ingredients list, SLSI certification.

#### [NEW] [src/lib/docgen/generator.ts](file:///e:/Documents/Projects/AI%20Challenge%20Sri%20Lanka%202026/project/src/lib/docgen/generator.ts)
*(Member 2 Responsibility)*
Document generation engine scaffold for turning compliance data into formatted PDFs (Product Spec Sheet, Checklist, Invoice).

#### [NEW] [src/lib/insights/tracker.ts](file:///e:/Documents/Projects/AI%20Challenge%20Sri%20Lanka%202026/project/src/lib/insights/tracker.ts)
Stretch goal logging system to track aggregate compliance gaps across SME uploads.

---

### User Interface & Web Application

#### [NEW] [src/app/page.tsx](file:///e:/Documents/Projects/AI%20Challenge%20Sri%20Lanka%202026/project/src/app/page.tsx)
*(Member 3 Responsibility)*
Interactive landing page with product upload form (photo dropzone + description input), feature breakdown, and stage progress visualization.

#### [NEW] [src/app/results/page.tsx](file:///e:/Documents/Projects/AI%20Challenge%20Sri%20Lanka%202026/project/src/app/results/page.tsx)
Results dashboard displaying:
- Extracted JSON attributes card
- Compliance score meter & gap checklist
- PDF Document download hub (Spec sheet, Checklist, Proforma Invoice)

#### [NEW] [src/app/dashboard/page.tsx](file:///e:/Documents/Projects/AI%20Challenge%20Sri%20Lanka%202026/project/src/app/dashboard/page.tsx)
Insights dashboard visualizing common SME compliance failures across categories.

---

## Verification Plan

### Automated Tests
1. **Build & Type Check**:
   ```bash
   npm run build
   ```
2. **Linting Check**:
   ```bash
   npm run lint
   ```

### Manual Verification
1. Verify directory structure matches team responsibilities.
2. Ensure Git repository is initialized with remote `https://github.com/inusha-thathsara/Tensor-Titans---AI-Challenge-Sri-Lanka-2026`.
3. Test local dev server (`npm run dev`) loads the landing page cleanly without runtime errors.
