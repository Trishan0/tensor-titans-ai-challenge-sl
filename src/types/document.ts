export interface ProductSpecSheet {
  title: string;
  exporterName: string;
  category: string;
  hsCode: string;
  materials: string[];
  dimensionsAndWeight: string;
  packagingDetails: string;
  complianceCertifications: string[];
  generatedAt: string;
  productSummary?: string;
}

export type DocType = 'specSheet' | 'checklist' | 'invoice' | 'all';

export interface ExportReadinessChecklist {
  productId: string;
  items: {
    checklistItem: string;
    status: 'Completed' | 'Pending' | 'Action Required';
    notes: string;
  }[];
}

export interface InvoiceTemplate {
  invoiceNumber: string;
  exporterDetails: {
    companyName: string;
    country: string;
    address: string;
  };
  consigneeDetails: {
    companyName: string;
    country: string;
    address: string;
  };
  productDetails: {
    description: string;
    hsCode: string;
    quantity: number;
    unitPriceUSD: number;
    totalUSD: number;
  }[];
  termsOfSale: string;
}

export interface GeneratedDocumentsBundle {
  specSheet: ProductSpecSheet;
  checklist: ExportReadinessChecklist;
  invoice: InvoiceTemplate;
  downloadUrls?: {
    specSheetPdf?: string;
    checklistPdf?: string;
    invoicePdf?: string;
  };
}

