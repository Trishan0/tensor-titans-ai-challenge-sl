import { renderToBuffer } from '@react-pdf/renderer';
import React from 'react';
import { ExportReadinessChecklist, GeneratedDocumentsBundle, InvoiceTemplate, ProductSpecSheet } from '@/types';
import { ChecklistPdfDocument, InvoicePdfDocument, SpecSheetPdfDocument } from './templates';

export async function renderSpecSheetPdf(data: ProductSpecSheet): Promise<Buffer> {
  const element = SpecSheetPdfDocument({ data }) as React.ReactElement;
  return await renderToBuffer(element as Parameters<typeof renderToBuffer>[0]);
}

export async function renderChecklistPdf(data: ExportReadinessChecklist): Promise<Buffer> {
  const element = ChecklistPdfDocument({ data }) as React.ReactElement;
  return await renderToBuffer(element as Parameters<typeof renderToBuffer>[0]);
}

export async function renderInvoicePdf(data: InvoiceTemplate): Promise<Buffer> {
  const element = InvoicePdfDocument({ data }) as React.ReactElement;
  return await renderToBuffer(element as Parameters<typeof renderToBuffer>[0]);
}

export async function renderAllDocumentsPdf(bundle: GeneratedDocumentsBundle): Promise<Buffer> {
  // Renders Spec Sheet PDF as default primary document bundle
  return await renderSpecSheetPdf(bundle.specSheet);
}
