import { ComplianceReport, DocType, ExtractedProductAttributes, GeneratedDocumentsBundle } from '@/types';
import { enhanceDocumentContent } from './enhancer';
import { renderAllDocumentsPdf, renderChecklistPdf, renderInvoicePdf, renderSpecSheetPdf } from './renderer';

/**
 * Member 2 Responsibility:
 * Document Generation LLM & PDF Engine.
 * Converts validated attributes and gap reports into Export Spec Sheet, Readiness Checklist, and Proforma Invoice templates.
 */
export async function generateExportDocuments(
  attributes: ExtractedProductAttributes,
  compliance: ComplianceReport,
  exporterName: string = 'Exporter name to be completed'
): Promise<GeneratedDocumentsBundle> {
  const timestamp = new Date().toISOString().split('T')[0];

  // Optional LLM enhancement step (falls back seamlessly if no key or error)
  const enhanced = await enhanceDocumentContent(attributes, compliance);

  const specSheet = {
    title: `Export Specification Sheet — ${attributes.productName || 'SME Product'}`,
    exporterName,
    category: attributes.category.replace('_', ' ').toUpperCase(),
    hsCode: compliance.recommendedHsCode,
    materials: attributes.materialComposition && attributes.materialComposition.length > 0
      ? attributes.materialComposition
      : ['Export Grade Natural Ingredients/Materials'],
    dimensionsAndWeight: attributes.netWeightOrDimensions || 'Standard Pack (Check SLSI Metric Rules)',
    packagingDetails: attributes.packagingType || 'Export-grade Sealed Pack',
    complianceCertifications: [
      `Preliminary readiness score: ${compliance.overallScore}/100`,
      `Automated guidance status: ${compliance.status.replace('_', ' ').toUpperCase()}`,
      `Ruleset: ${compliance.rulesetVersion} — domain review required`,
    ],
    generatedAt: timestamp,
    productSummary: enhanced.productSummary,
  };

  // Build items from standard checks + missing requirements dynamically
  const checklistItems = [
    {
      checklistItem: 'Country of Origin Tag ("Made in Sri Lanka")',
      status: attributes.countryOfOriginLabel ? ('Completed' as const) : ('Action Required' as const),
      notes: attributes.countryOfOriginLabel ? 'Verified on package' : 'Must print "Made in Sri Lanka" on primary packaging',
    },
    {
      checklistItem: 'Customs Tariff HS Code Designation',
      status: compliance.recommendedHsCode ? ('Completed' as const) : ('Pending' as const),
      notes: `Assigned HS Code: ${compliance.recommendedHsCode}`,
    },
    {
      checklistItem: 'SLSI Sector Standards Alignment',
      status: compliance.overallScore >= 80 ? ('Completed' as const) : ('Action Required' as const),
      notes: compliance.slsiReferenceDoc || 'Align with SLSI Category Guidelines',
    },
  ];

  // Dynamically attach missing requirements with enhanced remediation advice
  for (const req of compliance.missingRequirements) {
    const remediation = enhanced.checklistRemediations[req.id] || req.remediationStep;
    checklistItems.push({
      checklistItem: req.title || `Requirement: ${req.field}`,
      status: req.severity === 'critical' ? ('Action Required' as const) : ('Pending' as const),
      notes: `[${req.governingBody}] ${remediation}`,
    });
  }

  const checklist = {
    productId: `PROD-${attributes.category.slice(0, 3).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
    items: checklistItems,
  };

  const invoice = {
    invoiceNumber: `EXP-INV-${timestamp.replace(/-/g, '')}-${Math.floor(100 + Math.random() * 900)}`,
    exporterDetails: {
      companyName: exporterName,
      country: 'Sri Lanka',
      address: 'Industrial Zone, Colombo, Sri Lanka',
    },
    consigneeDetails: {
      companyName: 'Consignee name to be completed',
      country: 'Destination country to be completed',
      address: 'Consignee address to be completed',
    },
    productDetails: [
      {
        description: attributes.productName || `${attributes.category.toUpperCase()} SME Export Product`,
        hsCode: compliance.recommendedHsCode,
        quantity: 100,
        unitPriceUSD: 15.0,
        totalUSD: 1500.0,
      },
    ],
    termsOfSale: enhanced.invoiceTermsNotes || 'Commercial terms to be reviewed and completed by the exporter.',
  };

  return {
    specSheet,
    checklist,
    invoice,
  };
}

export async function generateAndRenderPdf(
  docType: DocType,
  attributes: ExtractedProductAttributes,
  compliance: ComplianceReport,
  exporterName: string = 'Exporter name to be completed'
): Promise<{ pdfBuffer: Buffer; filename: string }> {
  const bundle = await generateExportDocuments(attributes, compliance, exporterName);
  const dateStr = new Date().toISOString().split('T')[0];

  let pdfBuffer: Buffer;
  let filename: string;

  switch (docType) {
    case 'specSheet':
      pdfBuffer = await renderSpecSheetPdf(bundle.specSheet);
      filename = `ExportReady_SpecSheet_${dateStr}.pdf`;
      break;
    case 'checklist':
      pdfBuffer = await renderChecklistPdf(bundle.checklist);
      filename = `ExportReady_Checklist_${dateStr}.pdf`;
      break;
    case 'invoice':
      pdfBuffer = await renderInvoicePdf(bundle.invoice);
      filename = `ExportReady_ProformaInvoice_${dateStr}.pdf`;
      break;
    case 'all':
    default:
      pdfBuffer = await renderAllDocumentsPdf(bundle);
      filename = `ExportReady_DocumentBundle_${dateStr}.pdf`;
      break;
  }

  return { pdfBuffer, filename };
}
