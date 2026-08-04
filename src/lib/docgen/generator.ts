import { ComplianceReport, ExtractedProductAttributes, GeneratedDocumentsBundle } from '@/types';

/**
 * Member 2 Responsibility:
 * Document Generation LLM & PDF Engine.
 * Converts validated attributes and gap reports into Export Spec Sheet, Readiness Checklist, and Proforma Invoice templates.
 */
export async function generateExportDocuments(
  attributes: ExtractedProductAttributes,
  compliance: ComplianceReport,
  exporterName: string = 'Lanka SME Exporters Ltd.'
): Promise<GeneratedDocumentsBundle> {
  const timestamp = new Date().toISOString().split('T')[0];

  const specSheet = {
    title: `Export Specification Sheet — ${attributes.productName || 'SME Product'}`,
    exporterName,
    category: attributes.category.toUpperCase(),
    hsCode: compliance.recommendedHsCode,
    materials: attributes.materialComposition || ['Natural Organic Ingredients'],
    dimensionsAndWeight: attributes.netWeightOrDimensions || 'Standard Pack',
    packagingDetails: attributes.packagingType || 'Export-grade Sealed Pack',
    complianceCertifications: [
      `SLSI Compliance Score: ${compliance.overallScore}/100`,
      `EDB Export Verification Status: ${compliance.status.replace('_', ' ').toUpperCase()}`,
    ],
    generatedAt: timestamp,
  };

  const checklist = {
    productId: `PROD-${Math.floor(1000 + Math.random() * 9000)}`,
    items: [
      {
        checklistItem: 'Country of Origin Tag ("Made in Sri Lanka")',
        status: attributes.countryOfOriginLabel ? ('Completed' as const) : ('Action Required' as const),
        notes: attributes.countryOfOriginLabel ? 'Verified on package' : 'Must print on main export label',
      },
      {
        checklistItem: 'HS Code Customs Designation',
        status: compliance.recommendedHsCode ? ('Completed' as const) : ('Pending' as const),
        notes: `Assigned HS Code: ${compliance.recommendedHsCode}`,
      },
      {
        checklistItem: 'SLSI Quality Standard Alignment',
        status: compliance.overallScore >= 80 ? ('Completed' as const) : ('Action Required' as const),
        notes: compliance.slsiReferenceDoc || 'Check SLS guidelines',
      },
    ],
  };

  const invoice = {
    invoiceNumber: `EXP-INV-${timestamp.replace(/-/g, '')}-001`,
    exporterDetails: {
      companyName: exporterName,
      country: 'Sri Lanka',
      address: 'Industrial Zone, Colombo, Sri Lanka',
    },
    consigneeDetails: {
      companyName: 'Global Import Partners Inc.',
      country: 'United States / EU / APAC',
      address: 'Trade Port Plaza, Buyer Terminal',
    },
    productDetails: [
      {
        description: attributes.productName || 'Export Grade Product',
        hsCode: compliance.recommendedHsCode,
        quantity: 100,
        unitPriceUSD: 15.0,
        totalUSD: 1500.0,
      },
    ],
    termsOfSale: 'FOB Colombo (Incoterms 2020)',
  };

  return {
    specSheet,
    checklist,
    invoice,
  };
}
