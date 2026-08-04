import { NextResponse } from 'next/server';
import { extractProductAttributes } from '@/lib/vision/extractor';
import { evaluateCompliance } from '@/lib/compliance/engine';
import { generateExportDocuments } from '@/lib/docgen/generator';
import { ProductCategory } from '@/types';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { description, category, imageBase64 } = body as {
      description: string;
      category?: ProductCategory;
      imageBase64?: string;
    };

    if (!description && !imageBase64) {
      return NextResponse.json(
        { error: 'Either image or product description is required.' },
        { status: 400 }
      );
    }

    // Stage 2: Vision & Attribute Extraction
    const attributes = await extractProductAttributes(imageBase64 || null, description || '', category);

    // Stage 3: Compliance & Gap Analysis Engine
    const compliance = evaluateCompliance(attributes);

    // Stage 4: Document Generation Pipeline
    const documents = await generateExportDocuments(attributes, compliance);

    return NextResponse.json({
      success: true,
      attributes,
      compliance,
      documents,
    });
  } catch (error) {
    console.error('[API Analyze] Pipeline Execution Error:', error);
    return NextResponse.json(
      { error: 'Failed to process AI Export-Readiness pipeline.' },
      { status: 500 }
    );
  }
}
