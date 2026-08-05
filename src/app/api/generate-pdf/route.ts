import { NextResponse } from 'next/server';
import { generateAndRenderPdf } from '@/lib/docgen/generator';
import { DocType } from '@/types';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { docType = 'specSheet', attributes, compliance, exporterName } = body;

    if (!attributes || !compliance) {
      return NextResponse.json(
        { error: 'Missing required payload: attributes and compliance report are required.' },
        { status: 400 }
      );
    }

    const { pdfBuffer, filename } = await generateAndRenderPdf(
      docType as DocType,
      attributes,
      compliance,
      exporterName || 'Lanka SME Exporters Ltd.'
    );

    return new Response(new Uint8Array(pdfBuffer), {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Content-Length': pdfBuffer.length.toString(),
      },
    });
  } catch (error: any) {
    console.error('Error generating PDF document:', error);
    return NextResponse.json(
      { error: 'Failed to generate PDF document', details: error?.message || String(error) },
      { status: 500 }
    );
  }
}
