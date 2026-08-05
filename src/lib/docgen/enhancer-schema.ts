import { SchemaType } from '@google/generative-ai';

export interface EnhancedContent {
  productSummary: string;
  checklistRemediations: Record<string, string>;
  invoiceTermsNotes: string;
}

export const ENHANCER_OUTPUT_SCHEMA = {
  type: SchemaType.OBJECT,
  properties: {
    productSummary: {
      type: SchemaType.STRING,
      description: 'A formal 2-3 sentence export specification overview of the product for international buyers and customs documentation.',
    },
    checklistRemediations: {
      type: SchemaType.STRING,
      description: 'JSON stringified key-value mapping of requirement ID to actionable, detailed SME remediation advice.',
    },
    invoiceTermsNotes: {
      type: SchemaType.STRING,
      description: 'Standardized export terms note (e.g. Incoterms FOB Colombo, payment terms, regulatory compliance tags).',
    },
  },
  required: ['productSummary', 'checklistRemediations', 'invoiceTermsNotes'],
};
